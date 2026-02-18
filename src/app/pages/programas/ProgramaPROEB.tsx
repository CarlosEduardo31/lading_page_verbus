export function ProgramaPROEB() {
  return (
    <div>
      {/* Hero Section com fundo verde */}
      <section style={{ 
        background: 'var(--prosaeb-gradient)',
        paddingTop: '5rem',
        paddingBottom: '4rem',
        marginTop: 0
      }}>
        <div className="container">
          <h1 style={{ 
            fontSize: '2.5rem',
            fontWeight: '700',
            color: 'white',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            Programa PROSAEB
          </h1>
          <p style={{ 
            fontSize: '1.1rem',
            textAlign: 'center',
            color: 'rgba(255, 255, 255, 0.95)',
            maxWidth: '700px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            Sistema completo de avaliação e gestão de desempenho escolar
          </p>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="section" style={{ paddingTop: '3rem' }}>
        <div className="container">
         <div className="programa-detail" style={{
            border: '3px solid var(--prosaeb-color)',
            boxShadow: '0 8px 30px var(--prosaeb-shadow)'
          }}>
  <h2 style={{ color: 'var(--prosaeb-color)' }}>O que é o Programa PROSAEB?</h2>
  <p>
    O PROSAEB (Programa de Orientação e Sistema de Avaliação da Educação Básica) é uma solução completa
    focada na <strong>preparação para o Saeb</strong> e na melhoria dos indicadores educacionais (Ideb).
    Ele atua como um termômetro preciso da aprendizagem, permitindo que gestores e professores identifiquem
    falhas no ensino antes das avaliações oficiais.
  </p>
  <p>
    Desenvolvido para atender Secretarias de Educação e escolas privadas, o programa combina a aplicação
    de simulados rigorosos com uma plataforma de inteligência de dados que aponta exatamente quais
    habilidades da BNCC e da Matriz de Referência do Saeb precisam ser reforçadas.
  </p>

  <h3 style={{ color: 'var(--prosaeb-color)', borderLeft: '4px solid var(--prosaeb-color)', paddingLeft: '1rem' }}>Escopo do Programa</h3>
  <p>
    O PROSAEB oferece um ciclo completo de diagnóstico e intervenção pedagógica:
  </p>
  <ul style={{ 
    listStyle: 'none',
    padding: 0
  }}>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Simulados Padronizados:</strong> Aplicação de provas (impressas ou digitais) seguindo o rigor e o formato oficial do Saeb (Inep).</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Diagnóstico por Descritores:</strong> Relatórios detalhados que mostram quais competências específicas os alunos dominam ou não.</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Correção Automatizada:</strong> Tecnologia para leitura rápida de cartões-resposta e processamento ágil das notas.</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Plataforma de Gestão:</strong> Dashboards intuitivos para diretores e secretários acompanharem a evolução de cada turma e escola.</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Material de Intervenção:</strong> Subsídios para que o professor possa corrigir as rotas de aprendizagem com base nos erros dos alunos.</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Foco em Língua Portuguesa e Matemática:</strong> Prioridade nas disciplinas base para o 2º, 5º e 9º anos do Fundamental e 3º ano do Médio.</li>
  </ul>

  <h3 style={{ color: 'var(--prosaeb-color)', borderLeft: '4px solid var(--prosaeb-color)', paddingLeft: '1rem' }}>Benefícios</h3>
  <ul style={{ 
    listStyle: 'none',
    padding: 0
  }}>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}>Aumento consistente do <strong style={{ color: 'var(--prosaeb-color)' }}>Ideb</strong> (Índice de Desenvolvimento da Educação Básica).</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}>Familiarização dos alunos com o formato, tempo e estilo das provas oficiais do governo.</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}>Identificação precoce de lacunas de aprendizado (defasagem escolar).</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}>Direcionamento do planejamento pedagógico baseado em dados reais, não em "achismos".</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}>Comparativo de desempenho entre escolas da rede municipal ou estadual.</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}>Engajamento da comunidade escolar em torno de metas claras de qualidade.</li>
  </ul>

  <h3 style={{ color: 'var(--prosaeb-color)', borderLeft: '4px solid var(--prosaeb-color)', paddingLeft: '1rem' }}>Como contratar</h3>
  <p>
    O Programa PROSAEB oferece flexibilidade para atender redes de ensino de diferentes portes:
  </p>
  <ul style={{ 
    listStyle: 'none',
    padding: 0
  }}>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Pacote Completo (Rede Municipal):</strong> Diagnóstico, aplicação de simulados, plataforma de gestão e formação de gestores para análise de dados.</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Aplicação Pontual:</strong> Contratação de rodadas específicas de simulados (ex: Diagnóstica no início do ano e Somativa no final).</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Licenciamento da Plataforma:</strong> Acesso ao sistema para escolas que desejam aplicar suas próprias avaliações com nossa tecnologia.</li>
    <li style={{ 
      padding: '0.8rem 1rem',
      marginBottom: '0.5rem',
      borderLeft: '3px solid var(--prosaeb-color)',
      background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, transparent 100%)'
    }}><strong style={{ color: 'var(--prosaeb-color)' }}>Assessoria em Gestão Educacional:</strong> Consultoria para interpretação dos resultados e criação de planos de ação.</li>
  </ul>

            <div style={{ 
              marginTop: '3rem', 
              padding: '2rem', 
              background: 'var(--prosaeb-gradient)',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 6px 20px var(--prosaeb-shadow)'
            }}>
              <h3 style={{ color: 'white', marginBottom: '1rem' }}>
                Solicite uma proposta personalizada
              </h3>
              <p style={{ marginBottom: '1.5rem', color: 'rgba(255, 255, 255, 0.95)' }}>
                Entre em contato para conhecer como o Programa PROSAEB pode fortalecer a prática 
                pedagógica na sua escola ou rede de ensino. Desenvolvemos propostas customizadas 
                para atender às necessidades específicas da sua instituição.
              </p>
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column',
                gap: '1rem',
                alignItems: 'center'
              }}>
                <a 
                  href="https://wa.me/5581996995050?text=Olá! Gostaria de solicitar uma proposta do Programa PROSAEB" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn"
                  style={{ 
                    width: '100%', 
                    maxWidth: '300px',
                    background: 'white',
                    color: 'var(--prosaeb-color)',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  Solicitar proposta no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}