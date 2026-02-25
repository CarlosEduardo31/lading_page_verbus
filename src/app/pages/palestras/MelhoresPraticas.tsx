import { GraduationCap, Target, Users, CheckCircle } from "lucide-react";
import { ScrollAnimation } from "../../components/ScrollAnimation";
import praticasdeGestaoImage from "@/assets/palestras/gestao-educacional.png";

export function MelhoresPraticas() {
  return (
    <div>
      {/* Hero Section (igual Cursos: sem badge aqui em cima) */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <h1
            className="section-title color-white "
            style={{ marginTop: "0.5rem" }}
          >
            Melhores Práticas de Gestão, Docência e Avaliação
          </h1>
          <p className="section-subtitle">
            Estratégias práticas para gestores e educadores alcançarem
            excelência escolar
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
                    src={praticasdeGestaoImage}
                    alt="Melhores Práticas de Gestão"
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
                    Esta palestra discute gestão, ensino e avaliação. Traz
                    sugestões sobre como superar os desafios constantes do
                    cotidiano escolar. Para os gestores, apresentam-se os
                    princípios essenciais para uma gestão de sucesso e as
                    virtudes necessários de um líder.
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
                      Apresentar princípios essenciais para uma gestão escolar
                      de sucesso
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
                      Desenvolver virtudes de liderança educacional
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
                      Compartilhar melhores práticas de ensino e avaliação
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
                      Oferecer estratégias para superar desafios do cotidiano
                      escolar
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
                    Gestores escolares, diretores, coordenadores pedagógicos,
                    supervisores e professores que buscam excelência em gestão,
                    ensino e avaliação.
                  </p>

                  {/* CTA Final (mantido, só deixei responsivo igual Cursos) */}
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
                      Entre em contato conosco para agendar a palestra "Melhores
                      Práticas" para sua instituição. Adaptamos o conteúdo às
                      necessidades específicas do seu público.
                    </p>

                    <a
                      href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar a palestra Melhores Práticas de Gestão, Docência e Avaliação"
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
