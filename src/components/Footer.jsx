export default function Footer() {
    return (
      <footer className="footer">
        <p>© {new Date().getFullYear()} Ryzza Damian | Built with React 💙</p>
        <div className="socials">
          <a href="https://github.com/Ryzza-Damian" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </footer>
    );
  }  