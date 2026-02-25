import {
  GraduationCap,
  Briefcase,
  Crown,
  Star,
  Flame,
  Brain,
  Lightbulb,
  Disc,
} from "lucide-react";
import { ScrollAnimation } from "../components/ScrollAnimation";
import liderancaImage from "@/assets/workshops/lideranca.png";

export function Workshops() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h1 className="section-title color-white ">Workshops</h1>
          </ScrollAnimation>
          <ScrollAnimation variant="fade-in" delay={0.2}>
            <p className="section-subtitle color-white">
              Workshops práticos para desenvolvimento de habilidades específicas
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="programa-detail">
            {/* Workshop Principal */}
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
                    src={liderancaImage}
                    alt="Workshop de Liderança"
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
                      backgroundColor: "var(--accent)",
                      color: "white",
                      padding: "0.6rem 1.5rem",
                      borderRadius: "8px",
                      fontSize: "1rem",
                      fontWeight: "600",
                    }}
                  >
                    Workshop Exclusivo
                  </div>
                </div>

                {/* Conteúdo */}
                <div style={{ padding: "2rem" }}>
                  <h2
                    style={{
                      color: "var(--accent)",
                      margin: "0 0 1.5rem 0",
                      fontSize: "2rem",
                    }}
                  >
                    Modelo Mágico de Atendimento Excelente
                  </h2>

                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Este workshop convida a todos a descobrir o líder que há
                    dentro de si. Liderar bem é a condição essencial para a
                    sucesso de qualquer atividade pessoal ou profissional.
                  </p>

                  <h3
                    style={{
                      fontSize: "1.3rem",
                      marginTop: "2rem",
                      marginBottom: "1rem",
                    }}
                  >
                    O Workshop
                  </h3>

                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Este workshop convida a todos a descobrir o líder que há
                    dentro de si. Liderar bem é a condição essencial para a
                    sucesso de qualquer atividade pessoal ou profissional.
                    Advoga-se a premissa: liderança não é um dom, mas um
                    conjunto de habilidades que podem ser desenvolvidas para
                    melhorar o desempenho profissional.
                  </p>

                  <ul style={{ marginBottom: "1.5rem", lineHeight: "1.8" }}>
                    <li
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.5rem",
                      }}
                    >
                      <Disc
                        size={10}
                        color="var(--accent)"
                        style={{ marginTop: "0.4rem", flexShrink: 0 }}
                      />
                      <span>Quais as virtudes de um líder?</span>
                    </li>

                    <li
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.5rem",
                      }}
                    >
                      <Disc
                        size={10}
                        color="var(--accent)"
                        style={{ marginTop: "0.4rem", flexShrink: 0 }}
                      />
                      <span>Qual a diferença entre chefia e liderança?</span>
                    </li>

                    <li
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.5rem",
                      }}
                    >
                      <Disc
                        size={10}
                        color="var(--accent)"
                        style={{ marginTop: "0.4rem", flexShrink: 0 }}
                      />
                      <span>Quais os tipos de líderes?</span>
                    </li>

                    <li
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.5rem",
                      }}
                    >
                      <Disc
                        size={10}
                        color="var(--accent)"
                        style={{ marginTop: "0.4rem", flexShrink: 0 }}
                      />
                      <span>Como potencializar meu DNA de líder?</span>
                    </li>
                  </ul>

                  <h3
                    style={{
                      fontSize: "1.3rem",
                      marginTop: "2rem",
                      marginBottom: "1rem",
                    }}
                  >
                    Construindo Atitudes de Liderança
                  </h3>

                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Este workshop apresenta sugestões sobre como trabalhar as
                    virtudes de um líder a partir da mudança de hábitos tóxicos
                    para atitudes construtivas.
                  </p>
                  <h3
                    style={{
                      fontSize: "1.3rem",
                      marginTop: "2rem",
                      marginBottom: "1rem",
                    }}
                  >
                    Insights abordados:
                  </h3>
                  <div
                    style={{
                      backgroundColor: "var(--bg-body)",
                      padding: "1.5rem",
                      borderRadius: "8px",
                      marginBottom: "1.5rem",
                    }}
                  >
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                      <li style={{ marginBottom: "0.8rem" }}>
                        <strong>
                          <Crown
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Liderança, ambição e ganância
                        </strong>{" "}
                      </li>
                      <li style={{ marginBottom: "0.8rem" }}>
                        <strong>
                          <Star
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Qualidades de um líder
                        </strong>{" "}
                      </li>
                      <li style={{ marginBottom: "0.8rem" }}>
                        <strong>
                          <Flame
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Transpiração para inspiração da equipe
                        </strong>{" "}
                      </li>
                      <li style={{ marginBottom: "0.8rem" }}>
                        <strong>
                          <Brain
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Desejo de aprender sobre tudo, com todos e sempre
                        </strong>{" "}
                      </li>
                      <li style={{ marginBottom: "0.8rem" }}>
                        <strong>
                          <Lightbulb
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Criatividade no pensar e inovação no fazer
                        </strong>{" "}
                      </li>
                    </ul>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "1rem",
                      marginTop: "2rem",
                    }}
                  >
                    <a
                      href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar o Workshop Modelo Mágico de Atendimento Excelente"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{ width: "100%", maxWidth: "400px" }}
                    >
                      Solicitar orçamento no WhatsApp
                    </a>
                    {/* <a 
                      href="/contato" 
                      className="btn btn-outline" 
                      style={{ width: '100%', maxWidth: '400px' }}
                    >
                      Enviar mensagem
                    </a> */}
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            {/* Nota sobre personalização */}
            {/* <div
              style={{
                marginTop: "3rem",
                padding: "1.5rem",
                backgroundColor: "var(--bg-card)",
                borderRadius: "8px",
                borderLeft: "4px solid var(--accent)",
              }}
            >
              <p style={{ margin: 0, fontStyle: "italic" }}>
                💡 <strong>Workshops personalizados:</strong> Podemos adaptar o
                conteúdo e a duração do workshop conforme as necessidades
                específicas da sua empresa, setor de atuação e perfil dos
                participantes. Entre em contato para desenvolvermos uma proposta
                customizada.
              </p>
            </div> */}
          </div>
        </div>
      </section>
    </div>
  );
}
