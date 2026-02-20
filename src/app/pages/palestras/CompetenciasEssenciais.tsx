import { GraduationCap, Target, Users, CheckCircle } from "lucide-react";

export function CompetenciasEssenciais() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <div
            style={{
              display: "inline-block",
              background: "var(--accent-gradient)",
              color: "white",
              padding: "0.4rem 1rem",
              borderRadius: "6px",
              fontSize: "0.9rem",
              fontWeight: "600",
              marginBottom: "1rem",
            }}
          >
            Palestra Educacional
          </div>
          <h1 className="section-title" style={{ marginTop: "0.5rem" }}>
            Competências Essenciais
          </h1>
          <p className="section-subtitle">
            Reflexão sobre a prática pedagógica e desempenho profissional
            contemporâneo
          </p>
        </div>
      </section>

      {/* Imagem Destaque */}
      {/* <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ 
            width: '100%', 
            maxWidth: '900px',
            margin: '0 auto',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(96, 165, 250, 0.2)'
          }}>
            <img 
              src="https://institutoverbus.com.br/wp-content/uploads/2020/06/professores-inspiradores.png"
              alt="Competências Essenciais"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </section> */}

      {/* Conteúdo Principal */}
      <section className="section" style={{ paddingTop: "2rem" }}>
        <div className="container">
          <div className="programa-detail">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1.5rem",
                flexWrap: "wrap",
              }}
            >
              <GraduationCap size={36} style={{ color: "var(--accent)" }} />
              <h2 style={{ margin: 0 }}>Sobre a Palestra</h2>
            </div>

            <p
              style={{
                fontSize: "1.1rem",
                lineHeight: "1.8",
                marginBottom: "2rem",
              }}
            >
              Esta palestra pensa junto com o educador sobre a importância da
              sua atividade profissional, a necessidade de renovar sua prática
              pedagógica e a avaliar seu desempenho profissional em face às
              exigências do mundo contemporâneo.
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
                Desenvolver habilidades alinhadas às demandas contemporâneas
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
              Educadores de todos os níveis de ensino que desejam refletir sobre
              sua prática profissional e se atualizar diante das exigências do
              século XXI.
            </p>

            {/* CTA Final */}
            <div
              style={{
                textAlign: "center",
                marginTop: "4rem",
                padding: "2.5rem",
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
                Entre em contato conosco para agendar a palestra "Competências
                Essenciais" para sua instituição. Adaptamos o conteúdo às
                necessidades específicas do seu público.
              </p>
              <a
                href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar a palestra Competências Essenciais"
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
      </section>
    </div>
  );
}
