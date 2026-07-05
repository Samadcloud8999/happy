export default function Header({ sections, onParty }) {
  return (
    <header className="site-header" aria-label="Навигация">
      <a className="brand" href="#top" aria-label="К началу">
        HB
      </a>
      <nav className="nav-tabs">
        <a href="#gallery">{sections.gallery}</a>
        <a href="#videos">{sections.videos}</a>
        <a href="#camera">{sections.camera}</a>
      </nav>
      <button className="icon-party" type="button" onClick={onParty} aria-label="Конфетти">
        ✦
      </button>
    </header>
  );
}
