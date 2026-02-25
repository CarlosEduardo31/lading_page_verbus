import { GraduationCap, Target, Users, CheckCircle } from "lucide-react";
import { ScrollAnimation } from "../../components/ScrollAnimation";
import competenciasEssenciaisImage from "@/assets/palestras/competencias-essenciais.png";
export function CompetenciasEssenciais() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h1
              className="section-title color-white "
              style={{ marginTop: "0.5rem" }}
            >
              Competências Essenciais
            </h1>
          </ScrollAnimation>
          <ScrollAnimation variant="fade-in" delay={0.2}>
            <p className="section-subtitle">
              Reflexão sobre a prática pedagógica e desempenho profissional
              contemporâneo
            </p>
          </ScrollAnimation>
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
                    src={competenciasEssenciaisImage}
                    alt="Competências Essenciais"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />

                  {/* Badge por cima da imagem */}
                  <div
                    style={{
                      position: "absolute",
                      top: "1.5rem",
                      left: "1.5rem",
                      backgroundColor: "var(--accent)",
                      color: "white",
                      padding: "0.6rem 1.5rem",
                      borderRadius: "8px",
                      fontSize: "1rem",
                      fontWeight: "600",
                    }}
                  >
                    Palestra Educacional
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
                    <GraduationCap
                      size={36}
                      style={{ color: "var(--accent)" }}
                    />
                    <h2 style={{ margin: 0 }}>Sobre a Palestra</h2>
                  </div>

                  <p
                    style={{
                      fontSize: "1.1rem",
                      lineHeight: "1.8",
                      marginBottom: "2rem",
                    }}
                  >
                    Esta palestra pensa junto com o educador sobre a importância
                    da sua atividade profissional, a necessidade de renovar sua
                    prática pedagógica e a avaliar seu desempenho profissional
                    em face às exigências do mundo contemporâneo.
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
                      Refletir sobre o papel do educador no mundo atual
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
                      Identificar competências essenciais para a prática docente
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
                      Avaliar e renovar práticas pedagógicas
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
                      Desenvolver habilidades alinhadas às demandas
                      contemporâneas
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
                    Educadores de todos os níveis de ensino que desejam refletir
                    sobre sua prática profissional e se atualizar diante das
                    exigências do século XXI.
                  </p>

                  {/* CTA Final (mantido) */}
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
                      Entre em contato conosco para agendar a palestra
                      "Competências Essenciais" para sua instituição. Adaptamos
                      o conteúdo às necessidades específicas do seu público.
                    </p>

                    <a
                      href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar a palestra Competências Essenciais"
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
