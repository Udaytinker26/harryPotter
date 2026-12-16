import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <h2 className="section-title">The castle will still be here</h2>
        <p className="section-lede">Come back when the holidays end. Platform nine and three-quarters, eleven o’clock sharp.</p>
        <a className="btn" href="#hero">Back to the lake</a>
      </div>
      <p className="footer-note">
        An unofficial fan project, made for fun. Harry Potter and its characters belong to J.K.
        Rowling and Warner Bros. The wand costs seven Galleons in the books; the other shop prices
        are invented.
      </p>
    </footer>
  );
}
