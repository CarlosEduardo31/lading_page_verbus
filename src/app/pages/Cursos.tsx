import {
  BookOpen,
  Users,
  Clock,
  FileText,
  CheckCircle,
  MapPin,
} from "lucide-react";
import { ScrollAnimation } from "../components/ScrollAnimation";

export function Cursos() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h1 className="section-title color-white ">Cursos</h1>
          </ScrollAnimation>
          <ScrollAnimation variant="fade-in" delay={0.2}>
            <p className="section-subtitle color-white">
              Cursos presenciais de excelência para desenvolvimento profissional
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="programa-detail">
            {/* Curso Principal */}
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
                    src="https://images.unsplash.com/photo-1758270705087-76e81a5117bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnNwaXJlZCUyMHRlYWNoZXIlMjBjbGFzc3Jvb20lMjBlZHVjYXRpb258ZW58MXx8fHwxNzcwODk3OTk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Curso de Atendimento e Vendas"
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
                    Curso Presencial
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
                    Curso Presencial de Atendimento e Vendas
                  </h2>

                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Este curso ensina que a melhor inovação a fazer no
                    atendimento de uma organização é encantar o Cliente,
                    proporcionando uma experiência inesquecível de um agradável
                    relacionamento.
                  </p>

                  <h3
                    style={{
                      fontSize: "1.3rem",
                      marginTop: "2rem",
                      marginBottom: "1rem",
                    }}
                  >
                    O que é?
                  </h3>
                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Este curso ensina que a melhor inovação a fazer no
                    atendimento de uma organização é encantar o Cliente,
                    proporcionando uma experiência inesquecível de um agradável
                    relacionamento.
                  </p>
                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Conhecer para entender e atender cada Cliente como único são
                    atitudes essenciais das empresas que adotam a Cultura do
                    Atendimento como seu principal diferencial e sua maior
                    vantagem competitiva que permitem transformar o Cliente em
                    Fã da marca.
                  </p>
                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Como a Disney, toda empresa que adota a Cultura do
                    Atendimento Excelente e oferece uma Experiência de
                    Relacionamento com o Cliente recebe dele sua fidelidade por
                    muito tempo com sua empresa.
                  </p>

                  <h3
                    style={{
                      fontSize: "1.3rem",
                      marginTop: "2rem",
                      marginBottom: "1rem",
                    }}
                  >
                    Quais Habilidades?
                  </h3>
                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Neste curso, você vai aprender as diretrizes, técnicas e os
                    padrões-chave de atendimento da Disney (Segurança, Cortesia,
                    Espetáculo e Eficiência) que encantam tanto que 92% das
                    pessoas que conhecem a Disney retornam para reviver aquela
                    experiência mágica.
                  </p>
                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Inspirado na Disney, você vai poder criar seus próprios
                    padrões-chave de atendimento, escolhendo os mais relevantes
                    para sua empresa.
                  </p>
                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    O curso também você vai ensinar você a utilizar os gatilhos
                    verbais de influência e persuasão, os gestos, os tons de voz
                    e as posturas físicas da linguagem corporal que aumentarão
                    seu carisma e poder de influência sobre seus Clientes.
                  </p>

                  <h3
                    style={{
                      fontSize: "1.3rem",
                      marginTop: "2rem",
                      marginBottom: "1rem",
                    }}
                  >
                    Para quem?
                  </h3>
                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Este curso foi projetado para você, que deseja expandir sua
                    rede de relacionamentos e encantar Clientes pela forma
                    mágica de atendê-los.
                  </p>
                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Este curso foi pensado para você que quer se tornar um
                    profissional de sucesso que conquista pessoas com facilidade
                    e naturalidade.
                  </p>
                  <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                    Se você deseja ser um profissional de sucesso (empreendedor,
                    empresário, diretor, gerente, vendedor, comunicador,
                    jornalista, repórter, advogado, médico, dentista,
                    veterinário, recepcionista, atendente, garçon, manobrista),
                    este curso é para você.
                  </p>
                  {/* <h3
                    style={{
                      fontSize: "1.3rem",
                      marginTop: "2rem",
                      marginBottom: "1rem",
                    }}
                  >
                    Formato:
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
                          <MapPin
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Modalidade:
                        </strong>{" "}
                        Exclusivamente Presencial
                      </li>
                      <li style={{ marginBottom: "0.8rem" }}>
                        <strong>
                          <Clock
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Carga horária:
                        </strong>{" "}
                        Sob consulta (adaptável conforme necessidade)
                      </li>
                      <li style={{ marginBottom: "0.8rem" }}>
                        <strong>
                          <Users
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Público:
                        </strong>{" "}
                        Profissionais de vendas, atendimento, gestores e
                        empresários
                      </li>
                      <li style={{ marginBottom: "0.8rem" }}>
                        <strong>
                          <FileText
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Inclui:
                        </strong>{" "}
                        Apostila completa + Material de apoio + Certificado
                      </li>
                      <li>
                        <strong>
                          <CheckCircle
                            size={18}
                            style={{
                              display: "inline",
                              marginRight: "0.5rem",
                              verticalAlign: "middle",
                            }}
                          />
                          Formato:
                        </strong>{" "}
                        In-company (na sua empresa) ou Turmas abertas
                      </li>
                    </ul>
                  </div> */}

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
                      href="https://wa.me/5581996995050?text=Olá! Gostaria de mais informações sobre o Curso Presencial de Atendimento e Vendas"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{ width: "100%", maxWidth: "400px" }}
                    >
                      Entre em contato para mais informações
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

            {/* Nota sobre modalidade presencial */}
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
                💡 <strong>Nota importante:</strong> Todos os nossos cursos são
                exclusivamente presenciais, garantindo maior interação, prática
                e aproveitamento pelos participantes. Acreditamos que o
                aprendizado presencial proporciona experiências mais ricas e
                resultados superiores em desenvolvimento de habilidades
                práticas.
              </p>
            </div> */}
          </div>
        </div>
      </section>
    </div>
  );
}
