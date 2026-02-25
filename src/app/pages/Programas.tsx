import { Link } from "react-router";
import { Target, BookOpen, Shield } from "lucide-react";
import { ScrollAnimation } from "../components/ScrollAnimation";
import prosaebImage from "../../assets/programas/prosaeb.png";
import atestemeImage from "../../assets/programas/atesteme.jpeg";
import imgMunicipio from "../../assets/programas/municipio_mais_seguro.png";

export function Programas() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h1 className="section-title color-white">Programas</h1>
          </ScrollAnimation>
          <ScrollAnimation variant="fade-in" delay={0.2}>
            <p className="section-subtitle color-white">
              Soluções completas e inovadoras para educação e segurança pública
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Programas */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="programa-detail">
            <div
              className="cards-grid cards-grid-1"
              style={{ marginBottom: "3rem" }}
            >
              {/* Programa 1 - Atesteme */}
              <ScrollAnimation variant="fade-in-up" delay={0.1} duration={0.7}>
                <div
                  className="card"
                  style={{
                    padding: 0,
                    overflow: "hidden",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "240px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={atestemeImage}
                      alt="Programa Atesteme"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "1rem",
                        left: "1rem",
                        background: "var(--accent)",
                        color: "white",
                        padding: "0.4rem 1rem",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
                        boxShadow: "0 2px 8px rgba(96, 165, 250, 0.3)",
                      }}
                    >
                      Educacional
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "1.5rem",
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginBottom: "1rem",
                      }}
                    >
                      <Target size={28} style={{ color: "var(--accent)" }} />
                      <h3
                        style={{
                          fontSize: "1.5rem",
                          margin: 0,
                          color: "var(--text-primary)",
                        }}
                      >
                        Atesteme
                      </h3>
                    </div>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        marginBottom: "1.5rem",
                        flex: 1,
                      }}
                    >
                      Plataforma gamificada de desenvolvimento de competências.
                      Os estudantes realizam missões, acumulam conquistas e
                      sobem de nível enquanto desenvolvem habilidades essenciais
                      para o século XXI através de uma experiência envolvente e
                      motivadora.
                    </p>
                    <a
                      href="https://atesteme.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{
                        width: "100%",
                        display: "block",
                        textAlign: "center",
                      }}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Programa 2 - PROSAEB */}
              <ScrollAnimation variant="fade-in-up" delay={0.2} duration={0.7}>
                <div
                  className="card"
                  style={{
                    padding: 0,
                    overflow: "hidden",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "240px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={prosaebImage}
                      alt="Programa PROSAEB"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "1rem",
                        left: "1rem",
                        background: "var(--accent)",
                        color: "white",
                        padding: "0.4rem 1rem",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
                        boxShadow: "0 2px 8px rgba(96, 165, 250, 0.3)",
                      }}
                    >
                      Educacional
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "1.5rem",
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginBottom: "1rem",
                      }}
                    >
                      <BookOpen size={28} style={{ color: "var(--accent)" }} />
                      <h3
                        style={{
                          fontSize: "1.5rem",
                          margin: 0,
                          color: "var(--text-primary)",
                        }}
                      >
                        PROSAEB
                      </h3>
                    </div>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        marginBottom: "1.5rem",
                        flex: 1,
                      }}
                    >
                      Ferramenta completa de simulados e gestão de desempenho
                      escolar. Oferece avaliações diagnósticas alinhadas às
                      matrizes de referência, análise detalhada de resultados e
                      relatórios gerenciais para apoiar a tomada de decisão
                      pedagógica baseada em dados.
                    </p>
                    <a
                      href="https://prosaeb.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{
                        width: "100%",
                        display: "block",
                        textAlign: "center",
                      }}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Programa 3 - Município mais Seguro */}
              <ScrollAnimation variant="fade-in-up" delay={0.3} duration={0.7}>
                <div
                  className="card"
                  style={{
                    padding: 0,
                    overflow: "hidden",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "240px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={imgMunicipio}
                      alt="Programa Município mais Seguro"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "1rem",
                        left: "1rem",
                        background: "var(--accent)",
                        color: "white",
                        padding: "0.4rem 1rem",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
                        boxShadow: "0 2px 8px rgba(96, 165, 250, 0.3)",
                      }}
                    >
                      Segurança Pública
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "1.5rem",
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginBottom: "1rem",
                      }}
                    >
                      <Shield size={28} style={{ color: "var(--accent)" }} />
                      <h3
                        style={{
                          fontSize: "1.5rem",
                          margin: 0,
                          color: "var(--text-primary)",
                        }}
                      >
                        Município mais Seguro
                      </h3>
                    </div>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        marginBottom: "1.5rem",
                        flex: 1,
                      }}
                    >
                      Assessoria técnica especializada em Segurança Pública com
                      base na Lei 13.675/2018 (SUSP). Apoiamos municípios na
                      elaboração, implementação e monitoramento de políticas
                      públicas de segurança integradas, efetivas e alinhadas às
                      melhores práticas nacionais.
                    </p>
                    <a
                      href="https://institutoverbus.com.br/programas/maisseguranca"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{
                        width: "100%",
                        display: "block",
                        textAlign: "center",
                      }}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>
              </ScrollAnimation>
            </div>

            {/* CTA Final */}
            <div
              style={{
                textAlign: "center",
                marginTop: "3rem",
                padding: "2.5rem",
                backgroundColor: "var(--bg-card)",
                borderRadius: "12px",
                border: "2px solid var(--accent)",
              }}
            >
              <h3 style={{ marginBottom: "1rem", fontSize: "1.8rem" }}>
                Quer saber mais sobre nossos programas?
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
                Entre em contato conosco para conhecer melhor nossos programas e
                descobrir como podemos ajudar sua instituição a alcançar
                resultados excepcionais.
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <a
                  href="https://wa.me/5581996995050?text=Olá! Gostaria de conhecer os programas do Instituto Verbus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{ width: "100%", maxWidth: "400px" }}
                >
                  Fale conosco no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
