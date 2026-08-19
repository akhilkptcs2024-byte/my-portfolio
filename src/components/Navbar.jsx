import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["home", "about", "skills", "projects", "contact"];

  return (
    <header className="navbar">
      <a href="#home" className="logo" onClick={() => setOpen(false)}>AK<span>.</span></a>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map((item) => (
          <a key={item} href={`#${item}`} onClick={() => setOpen(false)}>
            {item[0].toUpperCase() + item.slice(1)}
          </a>
        ))}
      </nav>
      <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(!open)}>☰</button>
    </header>
  );
}
