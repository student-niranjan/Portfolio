import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} My Dynamic Portfolio | Built with 💙 MERN Stack</p>
    </footer>
  );
}
