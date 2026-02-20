import { Shield, Target, Users, CheckCircle } from "lucide-react";

export function PlanoMunicipal() {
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
            Palestra Corporativa
          </div>
          <h1 className="section-title" style={{ marginTop: "0.5rem" }}>
            Plano Municipal de Segurança Pública nos Municípios: Teoria e
            Prática
          </h1>
          <p className="section-subtitle">
            Elaboração e implementação de políticas públicas de segurança
            efetivas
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
              src="https://images.unsplash.com/photo-1724977490800-7bf332e6f256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaWMlMjBzYWZldHklMjBjaXR5JTIwc2VjdXJpdHl8ZW58MXx8fHwxNzcwODE4NzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Plano Municipal de Segurança Pública"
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
              implementação de planos de segurança efetivos, com base na Lei
              13.675/2018 (SUSP). É essencial para municípios que buscam
              estruturar suas políticas públicas de forma integrada e eficaz.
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
              Gestores públicos municipais, secretários de segurança, técnicos
              de planejamento, membros de conselhos de segurança e profissionais
              envolvidos com políticas públicas de segurança.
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
                Entre em contato conosco para agendar a palestra "Plano
                Municipal de Segurança Pública" para seu município. Adaptamos o
                conteúdo às necessidades específicas da sua gestão.
              </p>
              <a
                href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar a palestra Plano Municipal de Segurança Pública"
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
