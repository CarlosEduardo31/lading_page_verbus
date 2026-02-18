export function ProgramaATS() {
  return (
    <div>
      {/* Hero Section com fundo roxo */}
      <section style={{ 
        background: 'var(--atesteme-gradient)',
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
            Programa Atesteme
          </h1>
          <p style={{ 
            fontSize: '1.1rem',
            textAlign: 'center',
            color: 'rgba(255, 255, 255, 0.95)',
            maxWidth: '700px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            Plataforma gamificada de desenvolvimento de competências
          </p>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="section" style={{ paddingTop: '3rem' }}>
        <div className="container">
          <div className="programa-detail" style={{
            border: '3px solid var(--atesteme-color)',
            boxShadow: '0 8px 30px var(--atesteme-shadow)'
          }}>
            <h2 style={{ color: 'var(--atesteme-color)' }}>O que é o Programa Atesteme?</h2>
            <p>
              O Programa Atesteme é uma solução educacional inovadora focada na avaliação, desenvolvimento e certificação de competências digitais. Desenvolvido para atender às demandas da Política Nacional de Educação Digital (PNED) e da BNCC, o programa utiliza uma metodologia gamificada para transformar o aprendizado tecnológico em uma jornada engajadora.
            </p>
            <p>
              Através de uma plataforma interativa, o Atesteme diagnostica o nível de letramento digital dos usuários, oferece trilhas de aprendizagem personalizadas e emite certificações válidas, preparando estudantes e profissionais para os desafios do mundo conectado e do mercado de trabalho moderno.
            </p>

            <h3 style={{ color: 'var(--atesteme-color)', borderLeft: '4px solid var(--atesteme-color)', paddingLeft: '1rem' }}>Para quem é (público-alvo)</h3>
            <ul style={{ 
              listStyle: 'none',
              padding: 0
            }}>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Alunos da Educação Básica:</strong> (Fundamental e Médio) que precisam desenvolver a cultura digital.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Professores e Educadores:</strong> Que buscam aprimorar suas habilidades tecnológicas para a sala de aula.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Gestores Educacionais:</strong> Que necessitam diagnosticar e elevar o nível digital de suas escolas.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Jovens em busca do primeiro emprego:</strong> Que precisam comprovar habilidades digitais no currículo.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Profissionais de Diversas Áreas:</strong> Que precisam comprovar suas habilidades digitais, atualizar conhecimentos tecnológicos ou aumentar a produtividade no trabalho.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Secretarias de Educação:</strong> Para cumprimento das metas da BNCC e legislação educacional.</li>
            </ul>

            <h3 style={{ color: 'var(--atesteme-color)', borderLeft: '4px solid var(--atesteme-color)', paddingLeft: '1rem' }}>Como funciona (método/etapas)</h3>
            <p>
              O programa utiliza a gamificação como motor de aprendizado, estruturado em uma jornada de evolução constante:
            </p>
            <ul style={{ 
              listStyle: 'none',
              padding: 0
            }}>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Diagnóstico Inicial:</strong> O usuário realiza uma avaliação interativa para identificar seu nível atual de conhecimento digital.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Missões Gamificadas:</strong> Com base no resultado, o sistema libera "missões" (aulas e desafios) específicas para cobrir as lacunas de aprendizado.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Trilhas de Competência:</strong> O conteúdo é dividido em áreas essenciais: Cultura Digital, Pensamento Computacional, Segurança Online e Ferramentas Digitais.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Acúmulo de Conquistas:</strong> Ao completar tarefas, o aluno ganha recompensas virtuais (pontos), desbloqueia novos níveis e avatares, mantendo o engajamento alto.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Certificação:</strong> Ao final da cada jornada, o usuário realiza a avaliação final para obter o Certificado de Proficiência Digital, validando suas novas habilidades.</li>
            </ul>

            <h3 style={{ color: 'var(--atesteme-color)', borderLeft: '4px solid var(--atesteme-color)', paddingLeft: '1rem' }}>Resultados esperados</h3>
            <ul style={{ 
              listStyle: 'none',
              padding: 0
            }}>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Inclusão Digital Real:</strong> Alunos e professores preparados para usar a tecnologia de forma crítica e produtiva.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Cumprimento da Legislação:</strong> Adequação imediata às normas da BNCC (competência 5) e da PNED.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Alto Engajamento:</strong> Aumento do interesse dos alunos através da dinâmica de jogos e recompensas.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Empregabilidade:</strong> Jovens saindo da escola com um diferencial competitivo comprovado para o mercado de trabalho.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Cibercidadania:</strong> Formação de cidadãos conscientes sobre segurança, ética e responsabilidade na internet.</li>
              <li style={{ 
                padding: '0.8rem 1rem',
                marginBottom: '0.5rem',
                borderLeft: '3px solid var(--atesteme-color)',
                background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)'
              }}><strong style={{ color: 'var(--atesteme-color)' }}>Diagnóstico Preciso:</strong> Gestores com dados claros sobre a maturidade digital de sua rede de ensino.</li>
            </ul>

            <div style={{ 
              marginTop: '3rem', 
              padding: '2rem', 
              background: 'var(--atesteme-gradient)',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 6px 20px var(--atesteme-shadow)'
            }}>
              <h3 style={{ color: 'white', marginBottom: '1rem' }}>
                Interessado no Programa Atesteme?
              </h3>
              <p style={{ marginBottom: '1.5rem', color: 'rgba(255, 255, 255, 0.95)' }}>
                Entre em contato conosco para saber mais sobre como implementar o Programa Atesteme 
                na sua empresa e transformar seus resultados de vendas.
              </p>
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column',
                gap: '1rem',
                alignItems: 'center'
              }}>
                <a 
                  href="https://wa.me/5581996995050?text=Olá! Gostaria de saber mais sobre o Programa Atesteme" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn"
                  style={{ 
                    width: '100%', 
                    maxWidth: '300px',
                    background: 'white',
                    color: 'var(--atesteme-color)',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
                  }}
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