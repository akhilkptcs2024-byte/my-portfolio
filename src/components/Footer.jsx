export default function Footer() {
  return (
    <footer>
      <div className="footer-logo">AK<span>.</span></div>
      <p>© {new Date().getFullYear()} Akhil. Designed & built with React.</p>
      <a href="#home" aria-label="Back to top">↑</a>
    </footer>
  );
}
