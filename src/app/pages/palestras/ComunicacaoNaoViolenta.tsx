import { MessageCircle, Target, Users, CheckCircle } from "lucide-react";

export function ComunicacaoNaoViolenta() {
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
            Comunicação Não Violenta
          </h1>
          <p className="section-subtitle">
            Empatia e escuta ativa para relações mais saudáveis e produtivas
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
              src="https://drive.google.com/thumbnail?id=1hxjUUpCJY7zJ0mc9ShzAJcthlkV-GDBJ&sz=w1000"
              alt="Comunicação Não Violenta"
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
              <MessageCircle size={36} style={{ color: "var(--accent)" }} />
              <h2 style={{ margin: 0 }}>Sobre a Palestra</h2>
            </div>

            <p
              style={{
                fontSize: "1.1rem",
                lineHeight: "1.8",
                marginBottom: "2rem",
              }}
            >
              Esta palestra introduz os princípios da Comunicação Não Violenta
              (CNV) em ambientes corporativos e educacionais. Ensina a utilizar
              a empatia e a escuta ativa para resolver conflitos pacificamente e
              construir relações mais saudáveis e produtivas.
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
              Profissionais de todas as áreas, líderes, gestores, educadores,
              equipes de RH e qualquer pessoa que deseje melhorar suas
              habilidades de comunicação e relacionamento interpessoal.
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
                Entre em contato conosco para agendar a palestra "Comunicação
                Não Violenta" para sua organização. Adaptamos o conteúdo às
                necessidades específicas do seu ambiente.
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
      </section>
    </div>
  );
}
