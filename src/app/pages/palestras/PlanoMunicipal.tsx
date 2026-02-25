import { Shield, Target, Users, CheckCircle } from "lucide-react";
import { ScrollAnimation } from "../../components/ScrollAnimation";
import municipaldeSegurançaImage from "@/assets/palestras/seguranca-publica.jpg";

export function PlanoMunicipal() {
  return (
    <div>
      {/* Hero Section (igual padrão Cursos – sem badge aqui em cima) */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <h1
            className="section-title color-white "
            style={{ marginTop: "0.5rem" }}
          >
            Plano Municipal de Segurança Pública nos Municípios: Teoria e
            Prática
          </h1>
          <p className="section-subtitle">
            Elaboração e implementação de políticas públicas de segurança
            efetivas
          </p>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="programa-detail">
            <ScrollAnimation variant="fade-in-up" delay={0.1} duration={0.8}>
              <div
                style={{
                  marginTop: "2rem",
                  backgroundColor: "var(--bg-card)",
                  borderRadius: "12px",
                  border: "2px solid var(--accent)",
                  padding: 0,
                  overflow: "hidden",
                }}
              >
                {/* Imagem Hero com Badge */}
                <div
                  style={{
                    width: "100%",
                    height: "400px",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={municipaldeSegurançaImage}
                    alt="Plano Municipal de Segurança Pública"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      top: "1.5rem",
                      left: "1.5rem",
                      background: "var(--accent-gradient)",
                      color: "white",
                      padding: "0.6rem 1.5rem",
                      borderRadius: "8px",
                      fontSize: "1rem",
                      fontWeight: "600",
                    }}
                  >
                    Palestra Corporativa
                  </div>
                </div>

                {/* Conteúdo (mantido) */}
                <div style={{ padding: "2rem" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      marginBottom: "1.5rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <Shield size={36} style={{ color: "var(--accent)" }} />
                    <h2 style={{ margin: 0 }}>Sobre a Palestra</h2>
                  </div>

                  <p
                    style={{
                      fontSize: "1.1rem",
                      lineHeight: "1.8",
                      marginBottom: "2rem",
                    }}
                  >
                    Esta palestra orienta gestores e técnicos na elaboração e
                    implementação de planos de segurança efetivos, com base na
                    Lei 13.675/2018 (SUSP). É essencial para municípios que
                    buscam estruturar suas políticas públicas de forma integrada
                    e eficaz.
                  </p>

                  <h3
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--accent)",
                      marginTop: "2.5rem",
                      marginBottom: "1.5rem",
                    }}
                  >
                    <Target size={28} />
                    Objetivos da Palestra
                  </h3>

                  <ul
                    style={{
                      fontSize: "1.05rem",
                      lineHeight: "1.9",
                      paddingLeft: "1.5rem",
                    }}
                  >
                    <li>
                      <CheckCircle
                        size={20}
                        style={{
                          display: "inline",
                          verticalAlign: "middle",
                          marginRight: "0.5rem",
                          color: "var(--accent-secondary)",
                        }}
                      />
                      Apresentar fundamentos teóricos da Lei 13.675/2018 (SUSP)
                    </li>
                    <li>
                      <CheckCircle
                        size={20}
                        style={{
                          display: "inline",
                          verticalAlign: "middle",
                          marginRight: "0.5rem",
                          color: "var(--accent-secondary)",
                        }}
                      />
                      Orientar na elaboração de planos municipais de segurança
                    </li>
                    <li>
                      <CheckCircle
                        size={20}
                        style={{
                          display: "inline",
                          verticalAlign: "middle",
                          marginRight: "0.5rem",
                          color: "var(--accent-secondary)",
                        }}
                      />
                      Demonstrar estratégias práticas de implementação
                    </li>
                    <li>
                      <CheckCircle
                        size={20}
                        style={{
                          display: "inline",
                          verticalAlign: "middle",
                          marginRight: "0.5rem",
                          color: "var(--accent-secondary)",
                        }}
                      />
                      Fomentar a integração entre diferentes órgãos de segurança
                    </li>
                  </ul>

                  <h3
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--accent)",
                      marginTop: "2.5rem",
                      marginBottom: "1.5rem",
                    }}
                  >
                    <Users size={28} />
                    Público-Alvo
                  </h3>

                  <p style={{ fontSize: "1.05rem", lineHeight: "1.8" }}>
                    Gestores públicos municipais, secretários de segurança,
                    técnicos de planejamento, membros de conselhos de segurança
                    e profissionais envolvidos com políticas públicas de
                    segurança.
                  </p>

                  {/* CTA Final */}
                  <div
                    style={{
                      textAlign: "center",
                      marginTop: "4rem",
                      padding: "clamp(1.25rem, 4vw, 2.5rem)",
                      backgroundColor: "var(--bg-card)",
                      borderRadius: "12px",
                      border: "2px solid var(--accent)",
                    }}
                  >
                    <h3 style={{ marginBottom: "1rem", fontSize: "1.8rem" }}>
                      Contrate esta palestra
                    </h3>

                    <p
                      style={{
                        marginBottom: "2rem",
                        color: "var(--text-secondary)",
                        fontSize: "1.1rem",
                        maxWidth: "700px",
                        margin: "0 auto 2rem",
                      }}
                    >
                      Entre em contato conosco para agendar a palestra "Plano
                      Municipal de Segurança Pública" para seu município.
                      Adaptamos o conteúdo às necessidades específicas da sua
                      gestão.
                    </p>

                    <a
                      href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar a palestra Plano Municipal de Segurança Pública"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{
                        display: "inline-block",
                        width: "100%",
                        maxWidth: "420px",
                      }}
                    >
                      Solicitar orçamento no WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>
    </div>
  );
}
