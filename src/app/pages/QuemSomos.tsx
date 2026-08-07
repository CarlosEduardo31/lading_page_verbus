import {
  GraduationCap,
  Award,
  Briefcase,
  Target,
  Eye,
  Heart,
  CheckCircle,
  TrendingUp,
  Users,
  Laptop,
  Shield,
} from "lucide-react";
import { ScrollAnimation } from "../components/ScrollAnimation";
import quemSomosImage from "../../assets/quemSomos/quemsomos.jpg";

export function QuemSomos() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h1 className="section-title color-white">Quem Somos</h1>
          </ScrollAnimation>
          <ScrollAnimation variant="fade-in" delay={0.2}>
            <p className="section-subtitle color-white">
              Conheça o Instituto Verbus e nossa missão
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Sobre o Instituto */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "3rem",
              alignItems: "center",
              marginBottom: "2rem",
            }}
          >
            <ScrollAnimation variant="slide-in-left" delay={0.1} duration={0.8}>
              <div className="programa-detail">
                <h2>Sobre o Instituto Verbus</h2>
                <p style={{ fontSize: "1.1rem" }}>
                  Somos uma organização especializada no desenvolvimento de
                  pessoas — professores, gestores, supervisores e colaboradores
                  do mundo educacional e corporativo.
                </p>
                <p style={{ fontSize: "1.1rem" }}>
                  Somos uma equipe formada por{" "}
                  <strong>
                    mestres, doutores, pesquisadores e professores de
                    universidades brasileiras
                  </strong>
                  , com mais de 10 anos de atuação no mercado e compromisso com
                  a entrega de produtos de qualidade e potencial transformador.
                </p>
                <p style={{ fontSize: "1.1rem" }}>
                  Temos o propósito de ajudar pessoas e instituições a{" "}
                  <strong>transformar suas competências em habilidades</strong>.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation
              variant="slide-in-right"
              delay={0.1}
              duration={0.8}
            >
              <div
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 8px 24px rgba(96, 165, 250, 0.15)",
                }}
              >
                <img
                  src={quemSomosImage}
                  alt="Equipe Instituto Verbus em reunião"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Nossa Equipe */}
      {/* <section
        className="section"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h2 className="section-title">Nossa Equipe</h2>
            <p className="section-subtitle" style={{ maxWidth: "800px" }}>
              Uma equipe multidisciplinar de alto nível acadêmico e experiência
              prática
            </p>
          </ScrollAnimation>

          <div className="cards-grid">
            <ScrollAnimation variant="fade-in-up" delay={0.15} duration={0.7}>
              <div className="card" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <GraduationCap size={48} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="card-title">Formação Acadêmica</h3>
                <p className="card-description">
                  Mestres e doutores formados nas melhores universidades
                  brasileiras, com pesquisas reconhecidas em suas áreas de
                  atuação e publicações científicas relevantes.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation variant="fade-in-up" delay={0.25} duration={0.7}>
              <div className="card" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Award size={48} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="card-title">Pesquisadores Ativos</h3>
                <p className="card-description">
                  Profissionais engajados em pesquisas acadêmicas e aplicadas,
                  mantendo-se constantemente atualizados com as últimas
                  evidências científicas e tendências de suas áreas.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation variant="fade-in-up" delay={0.35} duration={0.7}>
              <div className="card" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Briefcase size={48} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="card-title">Experiência de Mercado</h3>
                <p className="card-description">
                  Mais de 10 anos de atuação prática em educação, gestão e
                  desenvolvimento organizacional, combinando teoria acadêmica
                  com aplicação real no mercado.
                </p>
              </div>
            </ScrollAnimation>

            Imagem da Equipe Multidisciplinar
            <ScrollAnimation variant="fade-in-up" delay={0.45} duration={0.8}>
              <div
                style={{
                  marginTop: "3rem",
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 8px 24px rgba(96, 165, 250, 0.15)",
                }}
              ></div>
            </ScrollAnimation>
          </div>
        </div>
      </section> */}

      {/* Nossa Missão e Visão */}
      {/* <section className="section">
        <div className="container">
          <div className="programa-detail">
            <ScrollAnimation variant="fade-in">
              <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>
                Missão, Visão e Valores
              </h2>
            </ScrollAnimation>

            <div className="services-cards-grid">
              <ScrollAnimation variant="fade-in-up" delay={0.1} duration={0.7}>
                <div
                  className="card"
                  style={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <h3
                    style={{
                      color: "var(--accent)",
                      fontSize: "1.5rem",
                      marginBottom: "1rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <Target size={28} /> Missão
                  </h3>
                  <p>
                    Transformar competências em habilidades práticas através da
                    educação de qualidade, desenvolvimento humano e soluções
                    inovadoras que geram impacto real na vida das pessoas e
                    organizações.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation variant="fade-in-up" delay={0.2} duration={0.7}>
                <div
                  className="card"
                  style={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <h3
                    style={{
                      color: "var(--accent)",
                      fontSize: "1.5rem",
                      marginBottom: "1rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <Eye size={28} /> Visão
                  </h3>
                  <p>
                    Ser referência nacional em desenvolvimento de pessoas e
                    instituições, reconhecidos pela excelência acadêmica aliada
                    à aplicação prática e resultados transformadores.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation variant="fade-in-up" delay={0.3} duration={0.7}>
                <div
                  className="card"
                  style={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <h3
                    style={{
                      color: "var(--accent)",
                      fontSize: "1.5rem",
                      marginBottom: "1rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <Heart size={28} /> Valores
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                    <li>Excelência acadêmica e prática</li>
                    <li>Ética e transparência</li>
                    <li>Inovação baseada em evidências</li>
                    <li>Compromisso com resultados</li>
                  </ul>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </section> */}

      {/* Nossos Serviços */}
      {/* <section
        className="section"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h2 className="section-title">Nossos Serviços</h2>
            <p className="section-subtitle">
              Atuamos em áreas estratégicas de educação e desenvolvimento
              organizacional
            </p>
          </ScrollAnimation>

          <div className="programa-detail">
            <ScrollAnimation variant="fade-in-up" delay={0.1} duration={0.8}>
              <h3
                style={{
                  fontSize: "1.5rem",
                  marginBottom: "1.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <Laptop
                  size={36}
                  style={{ color: "var(--accent)", flexShrink: 0 }}
                />{" "}
                Educação Digital e Redes de Ensino
              </h3>
              <p>
                Apoiamos educadores e redes de ensino na implementação efetiva
                da educação digital conforme diretrizes do Ministério da
                Educação (MEC), incluindo:
              </p>
              <ul style={{ marginBottom: "2.5rem" }}>
                <li>
                  <strong>Política Nacional de Educação Digital (PNED):</strong>{" "}
                  Assessoria para implementação das diretrizes nacionais de
                  educação digital
                </li>
                <li>
                  <strong>Base Nacional Comum Curricular (BNCC):</strong>{" "}
                  Alinhamento de práticas pedagógicas com as competências e
                  habilidades previstas
                </li>
                <li>
                  <strong>BNCC Computacional:</strong> Integração do pensamento
                  computacional e tecnologias digitais no currículo escolar
                </li>
                <li>
                  Formação de professores para uso pedagógico de tecnologias
                </li>
                <li>Desenvolvimento de projetos de inovação educacional</li>
              </ul>
            </ScrollAnimation>

            <ScrollAnimation variant="fade-in-up" delay={0.2} duration={0.8}>
              <h3
                style={{
                  fontSize: "1.5rem",
                  marginBottom: "1.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <Shield
                  size={36}
                  style={{ color: "var(--accent)", flexShrink: 0 }}
                />{" "}
                Assessoria em Segurança Pública Municipal
              </h3>
              <p>
                Oferecemos assessoria técnica especializada para Secretarias de
                Segurança Pública e gestões municipais (Defesa Social) na
                construção de:
              </p>
              <ul style={{ marginBottom: "1.5rem" }}>
                <li>
                  <strong>Política Municipal de Segurança:</strong> Elaboração
                  de diretrizes estratégicas para segurança pública no município
                </li>
                <li>
                  <strong>Planos Municipais de Segurança:</strong> Documentos
                  técnicos completos com diagnóstico, estratégias e plano de
                  ação
                </li>
                <li>
                  <strong>Sistemas e Programas de Segurança Local:</strong>{" "}
                  Desenvolvimento de programas integrados de prevenção à
                  violência
                </li>
                <li>Capacitação de gestores e agentes de segurança pública</li>
                <li>Indicadores de monitoramento e avaliação</li>
              </ul>

              <div
                style={{
                  padding: "1.5rem",
                  backgroundColor: "var(--bg-body)",
                  borderRadius: "8px",
                  borderLeft: "4px solid var(--accent)",
                  marginTop: "1.5rem",
                }}
              >
                <p style={{ margin: 0, fontStyle: "italic" }}>
                  <strong>Base Legal:</strong> Todos os nossos serviços em
                  segurança pública são fundamentados na{" "}
                  <strong>Lei 13.675/2018</strong>, que instituiu o Sistema
                  Único de Segurança Pública (SUSP), garantindo conformidade
                  legal e técnica das soluções propostas.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section> */}

      {/* Nossos Serviços */}
      <section
        className="section"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h2 className="section-title">Nossos Serviços</h2>
            {/* <p className="section-subtitle">
              Atuamos em áreas estratégicas de educação e desenvolvimento
              organizacional
            </p> */}
          </ScrollAnimation>

          <div className="services-grid">
            {/* Serviço 1 */}
            <ScrollAnimation variant="fade-in-up" delay={0.1} duration={0.8}>
              <div className="card service-card">
                <div className="service-header">
                  <Laptop
                    size={36}
                    style={{ color: "var(--accent)", flexShrink: 0 }}
                  />
                  {/* <div className="service-icon">
                    <Laptop size={24} />
                  </div> */}
                  <div>
                    <h3 className="service-title">
                      Educação Digital e Redes de Ensino
                    </h3>
                    <p className="service-kicker">
                      Implementação efetiva com alinhamento às diretrizes do MEC
                    </p>
                  </div>
                </div>

                <p className="service-text">
                  Apoiamos educadores e redes de ensino na implementação efetiva
                  da educação digital conforme diretrizes do Ministério da
                  Educação (MEC), incluindo:
                </p>

                <ul className="service-list">
                  <li>
                    <strong>
                      Política Nacional de Educação Digital (PNED):
                    </strong>{" "}
                    Assessoria para implementação das diretrizes nacionais de
                    educação digital
                  </li>
                  <li>
                    <strong>Base Nacional Comum Curricular (BNCC):</strong>{" "}
                    Alinhamento de práticas pedagógicas com as competências e
                    habilidades previstas
                  </li>
                  <li>
                    <strong>BNCC Computacional:</strong> Integração do
                    pensamento computacional e tecnologias digitais no currículo
                    escolar
                  </li>
                  <li>
                    Formação de professores para uso pedagógico de tecnologias
                  </li>
                  <li>Desenvolvimento de projetos de inovação educacional</li>
                </ul>
              </div>
            </ScrollAnimation>

            {/* Serviço 2 */}
            <ScrollAnimation variant="fade-in-up" delay={0.2} duration={0.8}>
              <div className="card service-card">
                <div className="service-header">
                  <Shield
                    size={36}
                    style={{ color: "var(--accent)", flexShrink: 0 }}
                  />
                  {/* <div className="service-icon">
                    <Shield size={24} />
                  </div> */}
                  <div>
                    <h3 className="service-title">
                      Assessoria em Segurança Pública Municipal
                    </h3>
                    <p className="service-kicker">
                      Diagnóstico, plano e implementação com base legal
                    </p>
                  </div>
                </div>

                <p className="service-text">
                  Oferecemos assessoria técnica especializada para Secretarias
                  de Segurança Pública e gestões municipais (Defesa Social) na
                  construção de:
                </p>

                <ul className="service-list">
                  <li>
                    <strong>Política Municipal de Segurança:</strong> Elaboração
                    de diretrizes estratégicas para segurança pública no
                    município
                  </li>
                  <li>
                    <strong>Planos Municipais de Segurança:</strong> Documentos
                    técnicos completos com diagnóstico, estratégias e plano de
                    ação
                  </li>
                  <li>
                    <strong>Sistemas e Programas de Segurança Local:</strong>{" "}
                    Desenvolvimento de programas integrados de prevenção à
                    violência
                  </li>
                  <li>
                    Capacitação de gestores e agentes de segurança pública
                  </li>
                  <li>Indicadores de monitoramento e avaliação</li>
                </ul>

                <div className="service-callout">
                  <p>
                    <strong>Base Legal:</strong> Todos os nossos serviços em
                    segurança pública são fundamentados na{" "}
                    <strong>Lei 13.675/2018</strong>, que instituiu o Sistema
                    Único de Segurança Pública (SUSP), garantindo conformidade
                    legal e técnica das soluções propostas.
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Por que escolher o Instituto Verbus */}
      {/* <section className="section">
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h2 className="section-title color-white">
              Por que escolher o Instituto Verbus?
            </h2>
          </ScrollAnimation>

          <div className="cards-grid">
            <ScrollAnimation variant="fade-in-up" delay={0.1} duration={0.7}>
              <div className="card" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Target size={48} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="card-title">Qualidade Comprovada</h3>
                <p className="card-description">
                  Mais de 10 anos de atuação com histórico consistente de
                  resultados e clientes satisfeitos em diversos segmentos.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation variant="fade-in-up" delay={0.15} duration={0.7}>
              <div className="card" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Award size={48} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="card-title">Fundamentação Científica</h3>
                <p className="card-description">
                  Metodologias baseadas em pesquisas acadêmicas e evidências
                  científicas, não apenas em modismos ou achismos.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation variant="fade-in-up" delay={0.2} duration={0.7}>
              <div className="card" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <CheckCircle size={48} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="card-title">Aplicação Prática</h3>
                <p className="card-description">
                  Foco em resultados concretos e aplicação imediata, não apenas
                  teoria. Nossos clientes implementam e veem resultados reais.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation variant="fade-in-up" delay={0.25} duration={0.7}>
              <div className="card" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Users size={48} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="card-title">Customização</h3>
                <p className="card-description">
                  Soluções personalizadas para cada cliente, respeitando
                  contexto, cultura organizacional e necessidades específicas.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation variant="fade-in-up" delay={0.3} duration={0.7}>
              <div className="card" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Briefcase size={48} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="card-title">Equipe Multidisciplinar</h3>
                <p className="card-description">
                  Profissionais de diferentes áreas do conhecimento trabalhando
                  de forma integrada para soluções completas.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation variant="fade-in-up" delay={0.35} duration={0.7}>
              <div className="card" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <TrendingUp size={48} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="card-title">Foco em Resultados</h3>
                <p className="card-description">
                  Compromisso com indicadores mensuráveis e acompanhamento dos
                  resultados alcançados pelos nossos clientes.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section> */}
      <div style={{ padding: "3rem 0" }}></div>
      {/* CTA Final */}
      <section
        className="section"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="container">
          <ScrollAnimation variant="fade-in" delay={0.1} duration={0.8}>
            <div
              style={{
                textAlign: "center",
                maxWidth: "700px",
                margin: "0 auto",
              }}
            >
              <h2 className="section-title">Vamos transformar juntos?</h2>
              <p className="section-subtitle">
                Entre em contato conosco e descubra como podemos ajudar sua
                instituição ou empresa a alcançar novos patamares de excelência.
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
                  href="https://wa.me/5581996995050?text=Olá! Gostaria de conhecer mais sobre os serviços do Instituto Verbus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{ width: "100%", maxWidth: "400px" }}
                >
                  Falar no WhatsApp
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
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
}
