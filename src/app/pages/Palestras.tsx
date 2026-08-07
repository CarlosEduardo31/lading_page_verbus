import {
  GraduationCap,
  Lightbulb,
  BarChart,
  Users,
  Shield,
  MessageCircle,
  Briefcase,
} from "lucide-react";
import { Link } from "react-router";
import { ScrollAnimation } from "../components/ScrollAnimation";
import educadoresInspiradosImage from "@/assets/palestras/educadores-inspirados.png";
import competenciasEssenciaisImage from "@/assets/palestras/competencias-essenciais.png";
import praticasdeGestaoImage from "@/assets/palestras/gestao-educacional.png";
import conquistarClientesImage from "@/assets/palestras/excelencia-atendimento.png";
import municipaldeSegurançaImage from "@/assets/palestras/seguranca-publica.jpg";
import comunicaçaoNaoViolentaImage from "@/assets/palestras/comunicacao-nao-violenta.jpg";

export function Palestras() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h1 className="section-title color-white">Palestras</h1>
          </ScrollAnimation>
          <ScrollAnimation variant="fade-in" delay={0.2}>
            <p className="section-subtitle color-white">
              Palestras educacionais e corporativas ministradas por
              especialistas
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Introdução */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="programa-detail">
            {/* Palestras Educacionais */}
            <ScrollAnimation variant="fade-in" delay={0.1}>
              <h2
                style={{
                  fontSize: "2rem",
                  color: "var(--accent)",
                  marginBottom: "2rem",
                  textAlign: "center",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                <GraduationCap
                  size={40}
                  style={{ minWidth: "40px", minHeight: "40px" }}
                />
                Palestras Educacionais
              </h2>
            </ScrollAnimation>

            <div className="cards-grid" style={{ marginBottom: "4rem" }}>
              {/* Palestra 1 - Educadores Inspirados */}
              <ScrollAnimation variant="fade-in-up" delay={0.15} duration={0.7}>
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
                      height: "300px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={educadoresInspiradosImage}
                      alt="Educadores Inspirados"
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
                        backgroundColor: "var(--accent)",
                        color: "white",
                        padding: "0.4rem 1rem",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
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
                    <h3
                      style={{
                        fontSize: "1.5rem",
                        marginBottom: "1rem",
                        color: "var(--text-primary)",
                        minHeight: "3.6rem",
                        display: "flex",
                        alignItems: "flex-start",
                      }}
                    >
                      Educadores inspirados, resultados surpreendentes!
                    </h3>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        marginBottom: "1.5rem",
                        flex: 1,
                      }}
                    >
                      Esta palestra foi pensada para ser realizada no (re)início
                      das aulas ou em momentos em que o time de educadores
                      precisa ser animado e desafiado a aumentar o rendimento de
                      seus estudantes nas avaliações internas e externas.
                    </p>
                    {/* <Link
                      to="/palestras/educadores-inspirados"
                      className="btn"
                      style={{ width: "100%", textAlign: "center" }}
                    >
                      Saiba mais →
                    </Link> */}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Palestra 2 - Competências Essenciais */}
              <ScrollAnimation variant="fade-in-up" delay={0.25} duration={0.7}>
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
                      height: "300px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={competenciasEssenciaisImage}
                      alt="Competências Essenciais"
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
                        backgroundColor: "var(--accent)",
                        color: "white",
                        padding: "0.4rem 1rem",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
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
                    <h3
                      style={{
                        fontSize: "1.5rem",
                        marginBottom: "1rem",
                        color: "var(--text-primary)",
                        minHeight: "3.6rem",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Competências essenciais ao Professor do Século XXI
                    </h3>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        marginBottom: "1.5rem",
                        flex: 1,
                      }}
                    >
                      Esta palestra pensa junto com o educador sobre a
                      importância da sua atividade profissional, a necessidade
                      de renovar sua prática pedagógica e a avaliar seu
                      desempenho profissional em face às exigências do mundo
                      contemporâneo.
                    </p>
                    {/* <Link
                      to="/palestras/competencias-essenciais"
                      className="btn"
                      style={{ width: "100%", textAlign: "center" }}
                    >
                      Saiba mais →
                    </Link> */}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Palestra 3 - Melhores Práticas */}
              <ScrollAnimation variant="fade-in-up" delay={0.35} duration={0.7}>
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
                      height: "300px",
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
                        top: "1rem",
                        left: "1rem",
                        backgroundColor: "var(--accent)",
                        color: "white",
                        padding: "0.4rem 1rem",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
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
                    <h3
                      style={{
                        fontSize: "1.5rem",
                        marginBottom: "1rem",
                        color: "var(--text-primary)",
                        minHeight: "3.6rem",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      As melhores práticas de gestão, docência e avaliação
                    </h3>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        marginBottom: "1.5rem",
                        flex: 1,
                      }}
                    >
                      Esta palestra discute gestão, ensino e avaliação. Traz
                      sugestões sobre como superar os desafios constantes do
                      cotidiano escolar. Para os gestores, apresentam-se os
                      princípios essenciais para uma gestão de sucesso e as
                      virtudes necessários de um líder.
                    </p>
                    {/* <Link
                      to="/palestras/melhores-praticas"
                      className="btn"
                      style={{ width: "100%", textAlign: "center" }}
                    >
                      Saiba mais →
                    </Link> */}
                  </div>
                </div>
              </ScrollAnimation>
            </div>

            {/* Palestras Corporativas */}
            <ScrollAnimation variant="fade-in" delay={0.1}>
              <h2
                style={{
                  fontSize: "2rem",
                  color: "var(--accent)",
                  marginBottom: "2rem",
                  textAlign: "center",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                <Briefcase
                  size={40}
                  style={{ minWidth: "40px", minHeight: "40px" }}
                />
                Palestras Corporativas
              </h2>
            </ScrollAnimation>

            <div className="cards-grid" style={{ marginBottom: "3rem" }}>
              {/* Palestra 4 - Excelência no Atendimento */}
              <ScrollAnimation variant="fade-in-up" delay={0.15} duration={0.7}>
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
                      height: "300px",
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
                        top: "1rem",
                        left: "1rem",
                        backgroundColor: "var(--accent)",
                        color: "white",
                        padding: "0.4rem 1rem",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
                      }}
                    >
                      Corporativa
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
                    <h3
                      style={{
                        fontSize: "1.5rem",
                        marginBottom: "1rem",
                        color: "var(--text-primary)",
                        minHeight: "3.6rem",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Excelência no Atendimento para Conquistar Clientes
                    </h3>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        marginBottom: "1.5rem",
                        flex: 1,
                      }}
                    >
                      Esta palestra mostra o atendimento como o principal valor
                      de uma empresa. Ensina a transformar um consumidor em
                      cliente fã da marca.
                    </p>
                    {/* <Link
                      to="/palestras/excelencia-atendimento"
                      className="btn"
                      style={{ width: "100%", textAlign: "center" }}
                    >
                      Saiba mais →
                    </Link> */}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Palestra 5 - Plano Municipal */}
              <ScrollAnimation variant="fade-in-up" delay={0.25} duration={0.7}>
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
                      height: "300px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={municipaldeSegurançaImage}
                      alt="Plano Municipal de Segurança Pública"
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
                        backgroundColor: "var(--accent)",
                        color: "white",
                        padding: "0.4rem 1rem",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
                      }}
                    >
                      Corporativa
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
                    <h3
                      style={{
                        fontSize: "1.5rem",
                        marginBottom: "1rem",
                        color: "var(--text-primary)",
                        minHeight: "3.6rem",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Plano Municipal de Segurança Pública nos Municípios:
                      Teoria e Prática
                    </h3>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        marginBottom: "1.5rem",
                        flex: 1,
                      }}
                    >
                      Esta palestra orienta gestores e técnicos na elaboração e
                      implementação de planos de segurança efetivos, com base na
                      Lei 13.675/2018 (SUSP).
                    </p>
                    {/* <Link
                      to="/palestras/plano-municipal"
                      className="btn"
                      style={{ width: "100%", textAlign: "center" }}
                    >
                      Saiba mais →
                    </Link> */}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Palestra 6 - CNV */}
              <ScrollAnimation variant="fade-in-up" delay={0.35} duration={0.7}>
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
                      height: "300px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={comunicaçaoNaoViolentaImage}
                      alt="Comunicação Não Violenta"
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
                        backgroundColor: "var(--accent)",
                        color: "white",
                        padding: "0.4rem 1rem",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
                      }}
                    >
                      Corporativa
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
                    <h3
                      style={{
                        fontSize: "1.5rem",
                        marginBottom: "1rem",
                        color: "var(--text-primary)",
                        minHeight: "3.6rem",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Comunicação Não Violenta
                    </h3>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        marginBottom: "1.5rem",
                        flex: 1,
                      }}
                    >
                      Esta palestra introduz os princípios da Comunicação Não
                      Violenta (CNV) em ambientes corporativos e educacionais.
                      Ensina a utilizar a empatia e a escuta ativa para resolver
                      conflitos pacificamente e construir relações mais
                      saudáveis e produtivas.
                    </p>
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
                Contrate uma palestra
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
                Entre em contato conosco para agendar uma palestra personalizada
                para sua instituição ou empresa. Adaptamos o conteúdo às
                necessidades específicas do seu público e contexto
                organizacional.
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
                  href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar uma palestra do Instituto Verbus"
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
        </div>
      </section>
    </div>
  );
}
