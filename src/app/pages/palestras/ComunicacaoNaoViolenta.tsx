import {
  MessageCircle,
  Target,
  Users,
  CheckCircle,
  GraduationCap,
} from "lucide-react";
import { ScrollAnimation } from "../../components/ScrollAnimation";
import comunicaçaoNaoViolentaImage from "@/assets/palestras/comunicacao-nao-violenta.jpg";

export function ComunicacaoNaoViolenta() {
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
              Comunicação Não Violenta
            </h1>
          </ScrollAnimation>
          <ScrollAnimation variant="fade-in" delay={0.2}>
            <p className="section-subtitle">
              Empatia e escuta ativa para relações mais saudáveis e produtivas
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
                    src={comunicaçaoNaoViolentaImage}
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
                    Esta palestra introduz os princípios da Comunicação Não
                    Violenta (CNV) em ambientes corporativos e educacionais.
                    Ensina a utilizar a empatia e a escuta ativa para resolver
                    conflitos pacificamente e construir relações mais saudáveis
                    e produtivas.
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
                      Apresentar os fundamentos da Comunicação Não Violenta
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
                      Desenvolver habilidades de empatia e escuta ativa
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
                      Ensinar técnicas para resolução pacífica de conflitos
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
                      Promover relações mais saudáveis e produtivas no trabalho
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
                    Profissionais de todas as áreas, líderes, gestores,
                    educadores, equipes de RH e qualquer pessoa que deseje
                    melhorar suas habilidades de comunicação e relacionamento
                    interpessoal.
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
                      "Comunicação Não Violenta" para sua organização. Adaptamos
                      o conteúdo às necessidades específicas do seu ambiente.
                    </p>

                    <a
                      href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar a palestra Comunicação Não Violenta"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{ display: "inline-block" }}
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
