import { useState, useRef, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router";
import {
  Facebook,
  Instagram,
  Linkedin,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { ScrollToTop } from "./ScrollToTop";
import { WhatsAppButton } from "./WhatsAppButton";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOutrosOpen, setDropdownOutrosOpen] = useState(false);
  const location = useLocation();
  const dropdownOutrosRef = useRef<HTMLLIElement>(null);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setDropdownOutrosOpen(false);
  };

  const toggleDropdownOutros = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDropdownOutrosOpen(!dropdownOutrosOpen);
  };

  const handleHashNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string,
  ) => {
    // Se já estamos na home, fazer scroll suave
    if (location.pathname === "/") {
      e.preventDefault();
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      closeMenu();
    } else {
      // Se não estamos na home, o Link do React Router irá navegar normalmente
      closeMenu();
      // Aguardar navegação e depois fazer scroll
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownOutrosRef.current &&
        !dropdownOutrosRef.current.contains(event.target as Node)
      ) {
        setDropdownOutrosOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div>
      <ScrollToTop />
      <header className="header">
        <nav className="nav-container">
          <Link to="/" className="logo" onClick={closeMenu}>
            <ImageWithFallback
              src="https://institutoverbus.com.br/wp-content/uploads/2020/06/verbus-site.png"
              alt="Instituto Verbus"
              style={{
                height: "60px",
                width: "auto",
              }}
            />
          </Link>

          <button
            className="mobile-menu-btn"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
            <li>
              <Link to="/" className="nav-link" onClick={closeMenu}>
                Página Inicial
              </Link>
            </li>
            <li>
              <Link to="/programas" className="nav-link" onClick={closeMenu}>
                Programas
              </Link>
            </li>
            <li ref={dropdownOutrosRef}>
              <span className="nav-link" onClick={toggleDropdownOutros}>
                Outros Serviços <ChevronDown size={16} />
              </span>
              <ul
                className={`dropdown-menu ${dropdownOutrosOpen ? "active" : ""}`}
              >
                <li>
                  <Link to="/cursos" className="nav-link" onClick={closeMenu}>
                    Cursos
                  </Link>
                </li>
                <li>
                  <Link
                    to="/palestras"
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    Palestras
                  </Link>
                </li>
                <li>
                  <Link
                    to="/workshops"
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    Workshops
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/quem-somos" className="nav-link" onClick={closeMenu}>
                Quem Somos
              </Link>
            </li>
            <li>
              <Link to="/contato" className="nav-link" onClick={closeMenu}>
                Contato
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      <WhatsAppButton />

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <ImageWithFallback
                src="https://institutoverbus.com.br/wp-content/uploads/2020/06/verbus-site.png"
                alt="Instituto Verbus"
                style={{
                  maxWidth: "180px",
                  height: "auto",
                  marginBottom: "1rem",
                }}
              />
              <p>Transformando competências em habilidades</p>
              <div className="social-links">
                <a
                  href="https://www.facebook.com/institutoverbus/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="https://www.instagram.com/institutoverbus/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://br.linkedin.com/in/instituto-verbus-b46590183"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            {/* <div className="footer-section">
              <h3>Programas</h3>
              <Link to="/programas/ats">Atesteme</Link>
              <Link to="/programas/proeb">PROSAEB</Link>
              <Link to="/programas/cidade-mais-segura">
                Município mais Seguro
              </Link>
            </div> */}

            <div className="footer-section">
              <h3>Programas</h3>

              <a
                href="https://atesteme.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Atesteme
              </a>

              <a
                href="https://prosaeb.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                PROSAEB
              </a>

              <a
                href="https://institutoverbus.com.br/programas/maisseguranca"
                target="_blank"
                rel="noopener noreferrer"
              >
                Município mais Seguro
              </a>
            </div>

            <div className="footer-section">
              <h3>Links Rápidos</h3>
              <Link to="/">Página Inicial</Link>
              <Link to="/programas">Programas</Link>
              <Link to="/#servicos">Nossos Serviços</Link>
              <Link to="/quem-somos">Quem Somos</Link>
              <Link to="/contato">Contato</Link>
            </div>

            <div className="footer-section">
              <h3>Contato</h3>
              <p>
                <Phone size={16} className="icon" /> (81) 99699-5050
              </p>
              <p>
                <Mail size={16} className="icon" />{" "}
                atendimento@institutoverbus.com
              </p>
              <p>
                <MapPin size={16} className="icon" /> Rua do Sossego, 706
                <br />
                Santo Amaro — Recife/PE
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 Instituto Verbus. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
