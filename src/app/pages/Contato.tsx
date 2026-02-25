import { Phone, Mail, MapPin } from "lucide-react";
import { ScrollAnimation } from "../components/ScrollAnimation";

export function Contato() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h1 className="section-title color-white ">Entre em Contato</h1>
          </ScrollAnimation>
          <ScrollAnimation variant="fade-in" delay={0.2}>
            <p className="section-subtitle color-white">
              Estamos prontos para atender você. Entre em contato conosco!
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Informações de Contato */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-info">
            {/* WhatsApp */}
            <ScrollAnimation variant="fade-in-up" delay={0.1} duration={0.7}>
              <div className="contact-item">
                <div>
                  <div className="contact-item-icon">
                    <Phone size={40} style={{ color: "var(--accent)" }} />
                  </div>
                  <h3>WhatsApp</h3>
                  <p>(81) 99699-5050</p>
                </div>
                <a
                  href="https://wa.me/5581996995050"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    marginTop: "1rem",
                    display: "inline-block",
                    width: "100%",
                  }}
                >
                  Enviar mensagem
                </a>
              </div>
            </ScrollAnimation>

            {/* Email */}
            <ScrollAnimation variant="fade-in-up" delay={0.2} duration={0.7}>
              <div className="contact-item">
                <div>
                  <div className="contact-item-icon">
                    <Mail size={40} style={{ color: "var(--accent)" }} />
                  </div>
                  <h3>E-mail</h3>
                  <a
                    href="mailto:atendimento@institutoverbus.com"
                    style={{
                      wordBreak: "break-word",
                      overflowWrap: "break-word",
                    }}
                  >
                    atendimento@institutoverbus.com
                  </a>
                </div>
                <div style={{ marginTop: "1rem" }}></div>
              </div>
            </ScrollAnimation>

            {/* Endereço */}
            <ScrollAnimation variant="fade-in-up" delay={0.3} duration={0.7}>
              <div className="contact-item">
                <div>
                  <div className="contact-item-icon">
                    <MapPin size={40} style={{ color: "var(--accent)" }} />
                  </div>
                  <h3>Endereço</h3>
                  <p>Rua do Sossego, 706</p>
                  <p>Santo Amaro — Recife/PE</p>
                </div>
                <div style={{ marginTop: "1rem" }}></div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section
        className="section"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h2 className="section-title">Nossa Localização</h2>
            <p className="section-subtitle">
              Rua do Sossego, 706 — Santo Amaro — Recife/PE
            </p>
          </ScrollAnimation>

          <ScrollAnimation variant="fade-in-up" delay={0.2} duration={0.8}>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d987.6193427603017!2d-34.88333088538708!3d-8.052690213205107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ab189499f37e29%3A0xcdf6d65851185132!2sR.%20do%20Sossego%2C%20706%20-%20Arruda%2C%20Recife%20-%20PE%2C%2050100-150!5e0!3m2!1spt-BR!2sbr!4v1770837328749!5m2!1spt-BR!2sbr"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Instituto Verbus"
              />
            </div>

            <div style={{ textAlign: "center", marginTop: "2rem" }}>
              <p
                style={{
                  color: "var(--text-secondary)",
                  marginBottom: "1rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                }}
              >
                <MapPin size={20} /> Santo Amaro, Recife - PE
              </p>
              <a
                href="https://www.google.com/maps/search/Rua+do+Sossego+706+Santo+Amaro+Recife+PE"
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Abrir no Google Maps
              </a>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
}
