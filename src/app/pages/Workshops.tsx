import { GraduationCap, Briefcase, Users, Target, Clock, FileText, CheckCircle } from 'lucide-react';
import { ScrollAnimation } from '../components/ScrollAnimation';

export function Workshops() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: '4rem' }}>
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h1 className="section-title">Workshops</h1>
          </ScrollAnimation>
          <ScrollAnimation variant="fade-in" delay={0.2}>
            <p className="section-subtitle">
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
              <div style={{ 
                marginTop: '2rem', 
                backgroundColor: 'var(--bg-card)', 
                borderRadius: '12px', 
                border: '2px solid var(--accent)',
                padding: 0,
                overflow: 'hidden'
              }}>
                {/* Imagem Hero com Badge */}
                <div style={{ 
                  width: '100%', 
                  height: '400px', 
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <img 
                    src="https://images.unsplash.com/photo-1768796370577-c6e8b708b980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvcmtzaG9wJTIwdHJhaW5pbmclMjBzZW1pbmFyJTIwcGVvcGxlfGVufDF8fHx8MTc3MDg5ODY1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Workshop Modelo Mágico"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '1.5rem',
                    left: '1.5rem',
                    backgroundColor: 'var(--accent)',
                    color: 'white',
                    padding: '0.6rem 1.5rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600'
                  }}>
                    Workshop Exclusivo
                  </div>
                </div>

                {/* Conteúdo */}
                <div style={{ padding: '2rem' }}>
                  <h2 style={{ color: 'var(--accent)', margin: '0 0 1.5rem 0', fontSize: '2rem' }}>
                    Modelo Mágico de Atendimento Excelente
                  </h2>
                  
                  <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                    Workshop exclusivo que ensina uma metodologia comprovada para transformar 
                    o atendimento ao cliente. O "Modelo Mágico" é uma abordagem prática, 
                    estruturada e facilmente replicável que pode ser implementada imediatamente 
                    após o workshop, gerando resultados visíveis desde os primeiros dias.
                  </p>
                  
                  <h3 style={{ fontSize: '1.3rem', marginTop: '2rem', marginBottom: '1rem' }}>
                    O que torna o modelo "mágico":
                  </h3>
                  <ul style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
                    <li><strong>Simplicidade:</strong> Metodologia simples, direta e fácil de aplicar 
                        no dia a dia</li>
                    <li><strong>Estrutura clara:</strong> Passo a passo definido que pode ser seguido 
                        por qualquer profissional</li>
                    <li><strong>Técnicas de rapport:</strong> Como criar conexão genuína e instantânea 
                        com o cliente</li>
                    <li><strong>Estratégias de encantamento:</strong> Métodos para surpreender 
                        positivamente e criar experiências memoráveis</li>
                    <li><strong>Gestão de expectativas:</strong> Como alinhar, gerenciar e superar 
                        as expectativas dos clientes</li>
                    <li><strong>Fidelização natural:</strong> Como transformar clientes satisfeitos 
                        em promotores entusiastas da marca</li>
                    <li><strong>Resultados imediatos:</strong> Técnicas que funcionam desde a primeira 
                        aplicação</li>
                  </ul>

                  <h3 style={{ fontSize: '1.3rem', marginTop: '2rem', marginBottom: '1rem' }}>
                    O que você vivenciará no workshop:
                  </h3>
                  <ul style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
                    <li>Exercícios práticos de aplicação do Modelo Mágico em situações reais</li>
                    <li>Simulações de atendimento com feedback individualizado</li>
                    <li>Estudos de caso de sucesso de empresas que aplicaram o modelo</li>
                    <li>Dinâmicas em grupo para fixação das técnicas</li>
                    <li>Role-playing para praticar situações desafiadoras</li>
                    <li>Material de apoio com checklist e ferramentas práticas</li>
                    <li>Plano de ação personalizado para implementação na sua empresa</li>
                  </ul>

                  <h3 style={{ fontSize: '1.3rem', marginTop: '2rem', marginBottom: '1rem' }}>
                    Formato do Workshop:
                  </h3>
                  <div style={{ 
                    backgroundColor: 'var(--bg-body)', 
                    padding: '1.5rem', 
                    borderRadius: '8px',
                    marginBottom: '1.5rem'
                  }}>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      <li style={{ marginBottom: '0.8rem' }}>
                        <strong><Clock size={18} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />Duração:</strong> 4 a 8 horas (flexível conforme necessidade)
                      </li>
                      <li style={{ marginBottom: '0.8rem' }}>
                        <strong><Target size={18} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />Metodologia:</strong> Prática, dinâmica e altamente interativa
                      </li>
                      <li style={{ marginBottom: '0.8rem' }}>
                        <strong><Users size={18} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />Ideal para:</strong> Equipes de atendimento, vendas e relacionamento 
                        com cliente
                      </li>
                      <li style={{ marginBottom: '0.8rem' }}>
                        <strong><Users size={18} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />Tamanho da turma:</strong> Grupos reduzidos (máximo 30 participantes) 
                        para garantir prática
                      </li>
                      <li style={{ marginBottom: '0.8rem' }}>
                        <strong><FileText size={18} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />Inclui:</strong> Material de apoio completo + Checklist do Modelo 
                        Mágico + Certificado
                      </li>
                      <li>
                        <strong><CheckCircle size={18} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />Formato:</strong> In-company (na sua empresa) ou Turmas abertas
                      </li>
                    </ul>
                  </div>

                  <h3 style={{ fontSize: '1.3rem', marginTop: '2rem', marginBottom: '1rem' }}>
                    Benefícios imediatos:
                  </h3>
                  <ul style={{ marginBottom: '2rem', lineHeight: '1.8' }}>
                    <li>Melhoria imediata na qualidade do atendimento</li>
                    <li>Aumento da satisfação e fidelização de clientes</li>
                    <li>Redução de conflitos e reclamações</li>
                    <li>Equipe mais motivada e confiante</li>
                    <li>Diferenciação competitiva através do atendimento</li>
                    <li>Aumento nas indicações e recomendações espontâneas</li>
                  </ul>

                  <div style={{ 
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem',
                    marginTop: '2rem' 
                  }}>
                    <a 
                      href="https://wa.me/5581996995050?text=Olá! Gostaria de contratar o Workshop Modelo Mágico de Atendimento Excelente" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn"
                      style={{ width: '100%', maxWidth: '400px' }}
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
            <div style={{ 
              marginTop: '3rem', 
              padding: '1.5rem', 
              backgroundColor: 'var(--bg-card)', 
              borderRadius: '8px',
              borderLeft: '4px solid var(--accent)'
            }}>
              <p style={{ margin: 0, fontStyle: 'italic' }}>
                💡 <strong>Workshops personalizados:</strong> Podemos adaptar o conteúdo e a 
                duração do workshop conforme as necessidades específicas da sua empresa, setor 
                de atuação e perfil dos participantes. Entre em contato para desenvolvermos 
                uma proposta customizada.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}