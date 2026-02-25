import { Briefcase, Target, Users, CheckCircle } from "lucide-react";
import { ScrollAnimation } from "../../components/ScrollAnimation";
import conquistarClientesImage from "@/assets/palestras/excelencia-atendimento.png";

export function ExcelenciaAtendimento() {
  return (
    <div>
      {/* Hero Section (igual Cursos: sem badge aqui em cima) */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <h1
            className="section-title color-white "
            style={{ marginTop: "0.5rem" }}
          >
            Excelência no Atendimento para Conquistar Clientes
          </h1>
          <p className="section-subtitle">
            Transforme consumidores em clientes fãs da sua marca
          </p>
        </div>
      </section>

      {/* Conteúdo Principal (card com imagem + badge em cima da imagem) */}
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
                {/* Imagem Hero com Badge (igual Cursos) */}
                <div
                  style={{
                    width: "100%",
                    height: "400px",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={conquistarClientesImage}
                    alt="Excelência no Atendimento"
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
                    <Briefcase size={36} style={{ color: "var(--accent)" }} />
                    <h2 style={{ margin: 0 }}>Sobre a Palestra</h2>
                  </div>

                  <p
                    style={{
                      fontSize: "1.1rem",
                      lineHeight: "1.8",
                      marginBottom: "2rem",
                    }}
                  >
                    Esta palestra mostra o atendimento como o principal valor de
                    uma empresa. Ensina a transformar um consumidor em cliente
                    fã da marca.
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
                      Destacar o atendimento como valor central da empresa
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
                      Ensinar técnicas para transformar consumidores em clientes
                      fãs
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
                      Desenvolver habilidades de relacionamento com clientes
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
                      Fortalecer a cultura de excelência no atendimento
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
                    Profissionais de atendimento, vendas, gestores, supervisores
                    e equipes que trabalham diretamente com clientes em empresas
                    de todos os portes e segmentos.
                  </p>

                  {/* CTA Final (mantido, só deixei responsivo) */}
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
                      "Excelência no Atendimento" para sua empresa. Adaptamos o
                      conteúdo às necessidades específicas do seu negócio.
                    </p>

                    <a
                      href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar a palestra Excelência no Atendimento"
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
