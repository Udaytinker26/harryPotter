import { STAG, samplePath } from './shapes';

const TAU = Math.PI * 2;
const GOLD = '255,214,130';
const CAST_SECONDS = { lumos: 9, leviosa: 6, alohomora: 4.5, expelliarmus: 3, incendio: 4.5, patronum: 7 };

const rand = (min, max) => min + Math.random() * (max - min);
const clamp01 = (n) => Math.min(1, Math.max(0, n));
const easeOut = (t) => 1 - (1 - clamp01(t)) ** 3;

/**
 * Draws the wand path, tracks how much of it has been traced, and plays the
 * spell once it is finished. `onLight(x, y, strength)` drives the Lumos reveal.
 */
export function createSpellStage(canvas, { onCast, onEnd, onLight }) {
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let spell = null;
  let guide = [];
  let reached = 0;
  let particles = [];
  let trail = [];
  let pointer = { x: 0, y: 0 };
  let cast = null; // { id, age }
  let autoTrace = false;
  let frame = 0;
  let last = 0;

  const unit = () => Math.min(width, height);

  function layout() {
    if (!spell) return;
    const size = unit() * 0.72;
    const ox = (width - size) / 2;
    const oy = (height - size) / 2;
    guide = samplePath(spell.path, 2).map(([x, y]) => [ox + (x / 100) * size, oy + (y / 100) * size]);
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    pointer = { x: width / 2, y: height / 2 };
    layout();
  }

  function spark(x, y, options = {}) {
    if (particles.length > 1600) return;
    const angle = rand(0, TAU);
    const speed = rand(10, options.speed ?? 60);
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      age: 0,
      life: rand(0.4, 1.1),
      size: rand(0.8, 2.6),
      color: GOLD,
      gravity: 40,
      ...options.props,
    });
  }

  function burst(x, y, count, speed, props) {
    for (let i = 0; i < count; i++) spark(x, y, { speed, props });
  }

  function startCast() {
    const [x, y] = guide[guide.length - 1];
    cast = { id: spell.id, age: 0, x, y };
    trail = [];
    autoTrace = false;
    burst(x, y, 70, 320);

    if (cast.id === 'patronum') {
      const size = Math.min(width * 0.94, height * 0.78);
      const ox = (width - size) / 2;
      const oy = height * 0.03; // leaves room for the spell name
      cast.stars = STAG.map(([sx, sy]) => ({
        fromX: x + rand(-40, 40),
        fromY: y + rand(-40, 40),
        toX: ox + (sx / 100) * size + rand(-1.6, 1.6),
        toY: oy + (sy / 100) * size + rand(-1.6, 1.6),
        delay: rand(0, 0.9),
        phase: rand(0, TAU),
        size: rand(0.9, 2.3),
        drift: rand(-70, 70),
      }));
    }
    onCast(spell.id);
  }

  function advance(x, y) {
    if (cast || !guide.length) return;
    const reach = Math.max(26, unit() * 0.075);
    // Look a few steps ahead so quick strokes still register.
    for (let i = Math.min(reached + 6, guide.length - 1); i >= reached; i--) {
      if (Math.hypot(guide[i][0] - x, guide[i][1] - y) < reach) {
        reached = i + 1;
        break;
      }
    }
    if (reached >= guide.length) startCast();
  }

  function strokeTo(x, y) {
    // Walk the gap since the last event: pointermove can skip a long way.
    const steps = Math.max(1, Math.ceil(Math.hypot(x - pointer.x, y - pointer.y) / 8));
    const { x: x0, y: y0 } = pointer;
    for (let i = 1; i <= steps && !cast; i++) {
      advance(x0 + ((x - x0) * i) / steps, y0 + ((y - y0) * i) / steps);
    }
    pointer = { x, y };
    if (!cast) {
      trail.push({ x, y, age: 0 });
      spark(x, y, { speed: 40 });
      spark(x, y, { speed: 40 });
    }
  }

  function glow(x, y, radius, color, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, `rgba(${color},${alpha})`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  function line(points, color, lineWidth) {
    if (points.length < 2) return;
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  function drawGuide(time) {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([2, 12]);
    line(guide, 'rgba(255,236,196,0.75)', 3.5);
    ctx.setLineDash([]);

    const done = guide.slice(0, reached);
    line(done, `rgba(${GOLD},0.25)`, 16);
    line(done, 'rgba(255,240,205,0.95)', 3.5);

    const [x, y] = guide[Math.min(reached, guide.length - 1)];
    const pulse = 0.5 + Math.sin(time * 4) * 0.5;
    glow(x, y, 34 + pulse * 10, GOLD, 0.55);
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, TAU);
    ctx.fillStyle = '#fff3d0';
    ctx.fill();
  }

  function drawTrail(dt) {
    trail = trail.filter((p) => (p.age += dt) < 0.45);
    for (let i = 1; i < trail.length; i++) {
      const alpha = 1 - trail[i].age / 0.45;
      line([[trail[i - 1].x, trail[i - 1].y], [trail[i].x, trail[i].y]], `rgba(${GOLD},${alpha * 0.8})`, 5 * alpha);
    }
  }

  function drawFeather(x, y, scale, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, -90, 0, 90);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(1, '#b9c4dc');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -95);
    ctx.bezierCurveTo(34, -70, 36, 0, 8, 62);
    ctx.lineTo(0, 66);
    ctx.lineTo(-6, 60);
    ctx.bezierCurveTo(-32, 10, -30, -60, 0, -95);
    ctx.fill();
    ctx.strokeStyle = 'rgba(70,84,120,0.4)';
    ctx.lineWidth = 1.2;
    for (let i = -70; i < 56; i += 9) {
      ctx.beginPath();
      ctx.moveTo(0, i + 12);
      ctx.lineTo(24, i - 6);
      ctx.moveTo(0, i + 12);
      ctx.lineTo(-21, i - 4);
      ctx.stroke();
    }
    ctx.strokeStyle = '#8390ad';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -88);
    ctx.quadraticCurveTo(5, 20, -3, 105);
    ctx.stroke();
    ctx.restore();
  }

  function drawLock(x, y, scale, open) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineCap = 'butt';

    ctx.save();
    ctx.translate(38, -10 - open * 26);
    ctx.rotate(open * 0.55);
    ctx.strokeStyle = '#c9ced8';
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.lineTo(0, -32);
    ctx.arc(-38, -32, 38, 0, Math.PI, true);
    ctx.lineTo(-76, open > 0.05 ? -4 : 12);
    ctx.stroke();
    ctx.restore();

    const g = ctx.createLinearGradient(-60, 0, 60, 90);
    g.addColorStop(0, '#f1cf7d');
    g.addColorStop(1, '#7d5418');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(-60, -6, 120, 98, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,36,8,0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-51, 3, 102, 80, 7);
    ctx.stroke();
    ctx.fillStyle = '#241404';
    ctx.beginPath();
    ctx.arc(0, 34, 11, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-6, 38);
    ctx.lineTo(6, 38);
    ctx.lineTo(9, 66);
    ctx.lineTo(-9, 66);
    ctx.fill();
    ctx.restore();
  }

  function drawWand(x, y, angle, length) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#9a6a3a';
    ctx.beginPath();
    ctx.moveTo(-length / 2, -3);
    ctx.lineTo(length / 2, -7);
    ctx.lineTo(length / 2, 7);
    ctx.lineTo(-length / 2, 3);
    ctx.fill();
    ctx.fillStyle = '#4a2c12';
    ctx.beginPath();
    ctx.roundRect(length * 0.22, -10, length * 0.3, 20, 6);
    ctx.fill();
    ctx.restore();
  }

  const effects = {
    lumos(age, fade) {
      const strength = easeOut(age / 0.8) * fade;
      onLight(pointer.x, pointer.y, strength);
      glow(pointer.x, pointer.y, unit() * 0.42, '255,244,214', 0.32 * strength);
      glow(pointer.x, pointer.y, 46, '255,255,255', strength);
    },

    leviosa(age, fade) {
      const rise = easeOut(age / 3.2);
      const x = width / 2 + Math.sin(age * 1.7) * width * 0.07;
      const y = height * 0.78 - rise * height * 0.42 + Math.sin(age * 2.4) * 10;
      ctx.globalAlpha = fade;
      glow(x, y, unit() * 0.35, '190,210,255', 0.35);
      drawFeather(x, y, unit() / 420, Math.sin(age * 1.7 + 0.6) * 0.45 + 0.3);
      ctx.globalAlpha = 1;
      if (Math.random() < 0.6) {
        spark(x + rand(-40, 40), y + rand(20, 90), { speed: 20, props: { color: '200,218,255', gravity: 25 } });
      }
    },

    alohomora(age, fade) {
      const open = easeOut((age - 0.9) / 0.5);
      const shake = age > 0.4 && age < 0.9 ? Math.sin(age * 70) * 5 : 0;
      ctx.globalAlpha = Math.min(1, age * 4) * fade;
      glow(width / 2, height / 2, unit() * (0.3 + open * 0.3), GOLD, 0.25 + open * 0.35);
      drawLock(width / 2 + shake, height / 2 - unit() * 0.02, unit() / 330, open);
      ctx.globalAlpha = 1;
      if (age > 0.9 && !cast.clicked) {
        cast.clicked = true;
        burst(width / 2, height / 2, 90, 360);
      }
    },

    expelliarmus(age, fade) {
      const hitX = width * 0.8;
      const y = height * 0.5;
      const reach = clamp01(age / 0.22);
      const bolt = clamp01(1 - (age - 0.35) / 0.35);
      if (bolt > 0) {
        const tip = width * 0.08 + (hitX - width * 0.08) * reach;
        const points = [];
        for (let x = width * 0.08; x < tip; x += 22) points.push([x, y + rand(-12, 12)]);
        points.push([tip, y]);
        line(points, `rgba(255,50,40,${0.3 * bolt})`, 22);
        line(points, `rgba(255,120,90,${bolt})`, 7);
        line(points, `rgba(255,235,220,${bolt})`, 2.5);
        glow(tip, y, 110, '255,80,50', 0.8 * bolt);
      }
      const fly = Math.max(0, age - 0.22);
      ctx.globalAlpha = fade;
      drawWand(
        hitX - fly * width * 0.14,
        y - fly * height * 0.75 + fly * fly * height * 0.5,
        -0.35 + fly * 11,
        unit() * 0.34
      );
      ctx.globalAlpha = 1;
      if (fly > 0 && !cast.hit) {
        cast.hit = true;
        burst(hitX, y, 130, 460, { color: '255,110,70' });
      }
    },

    incendio(age, fade) {
      const power = easeOut(age / 0.6) * fade;
      glow(width / 2, height * 0.85, unit() * 0.75, '255,110,30', 0.4 * power);
      const count = Math.round(16 * power);
      for (let i = 0; i < count; i++) {
        const offset = rand(-1, 1) * rand(0, 1);
        particles.push({
          x: width / 2 + offset * unit() * 0.38,
          y: height * 0.96,
          vx: -offset * 46 + rand(-14, 14),
          vy: -rand(0.45, 0.95) * height * (1 - Math.abs(offset) * 0.55),
          age: 0,
          life: rand(0.5, 1),
          size: rand(9, 24),
          color: Math.random() < 0.35 ? '255,190,70' : '255,92,22',
          gravity: 0,
          flame: true,
        });
      }
    },

    patronum(age) {
      const total = CAST_SECONDS.patronum;
      const leaving = clamp01((age - (total - 1.8)) / 1.8);
      const breathe = 0.75 + Math.sin(age * 2) * 0.25;
      glow(width / 2, height * 0.5, unit() * 0.75, '130,185,255', 0.38 * easeOut(age / 2) * (1 - leaving) * breathe);
      cast.stars.forEach((s) => {
        const t = easeOut((age - s.delay) / 1.5);
        const x = s.fromX + (s.toX - s.fromX) * t + Math.sin(age * 2 + s.phase) * 1.6 + s.drift * leaving;
        const y = s.fromY + (s.toY - s.fromY) * t + Math.cos(age * 1.8 + s.phase) * 1.6 - leaving * leaving * 160;
        const alpha = t * (1 - leaving) * (0.65 + Math.sin(age * 5 + s.phase) * 0.35);
        ctx.fillStyle = `rgba(150,200,255,${alpha * 0.28})`;
        ctx.beginPath();
        ctx.arc(x, y, s.size * 3.2, 0, TAU);
        ctx.fill();
        ctx.fillStyle = `rgba(235,246,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, s.size, 0, TAU);
        ctx.fill();
      });
    },
  };

  function drawParticles(dt) {
    particles = particles.filter((p) => (p.age += dt) < p.life);
    particles.forEach((p) => {
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const left = 1 - p.age / p.life;
      if (p.flame) {
        glow(p.x, p.y, p.size * (0.5 + left), p.color, left * 0.5);
        return;
      }
      ctx.fillStyle = `rgba(${p.color},${left})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, TAU);
      ctx.fill();
    });
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';

    if (autoTrace && !cast) {
      const [x, y] = guide[Math.min(reached, guide.length - 1)];
      strokeTo(x, y);
    }

    if (cast) {
      cast.age += dt;
      const total = CAST_SECONDS[cast.id];
      effects[cast.id](cast.age, clamp01((total - cast.age) / 0.8));
      ctx.globalCompositeOperation = 'lighter';
      if (cast.age >= total) {
        cast = null;
        reached = 0;
        onLight(0, 0, 0);
        onEnd();
      }
    } else if (guide.length) {
      drawGuide(now / 1000);
      drawTrail(dt);
    }
    drawParticles(dt);
  }

  function reset() {
    cast = null;
    reached = 0;
    autoTrace = false;
    trail = [];
    particles = [];
    onLight(0, 0, 0);
  }

  return {
    resize,
    setSpell(next) {
      spell = next;
      reset();
      layout();
    },
    begin(x, y) {
      pointer = { x, y };
      advance(x, y);
    },
    moveTo(x, y, drawing) {
      if (drawing) strokeTo(x, y);
      else pointer = { x, y };
    },
    castForMe() {
      if (cast) return;
      reached = 0;
      [pointer.x, pointer.y] = guide[0];
      autoTrace = true;
    },
    play() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    },
    pause() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
