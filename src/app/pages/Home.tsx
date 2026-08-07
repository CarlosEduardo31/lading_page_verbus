import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import {
  BookOpen,
  Mic,
  Target,
  Star,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { ScrollAnimation } from "../components/ScrollAnimation";
import prosaebImage from "@/assets/hero/PROSAEB.jpeg";
import atestemeImage from "@/assets/hero/Atesteme.png";
import imgMunicipio from "@/assets/hero/municipio_mais_seguro.png";
import equipeVerbusImage from "@/assets/home/instituto-verbus-equipe.jpg";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function Home() {
  return (
    <div>
      {/* Bloco 1 - Hero Carousel: Programas Principais */}
      <section className="hero" id="programas">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          className="swiper-container"
        >
          {/* Slide 1 - Programa Atesteme */}
          <SwiperSlide>
            <div className="hero-slide">
              <div
                className="hero-overlay"
                style={{
                  background:
                    "linear-gradient(135deg, rgb(142 85 242) 0%, rgb(154 53 219) 50%, rgb(169 11 192) 100%)",
                }}
              />
              <div
                className="hero-content"
                style={{ position: "relative", zIndex: 2 }}
              >
                <div className="container">
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr",
                      gap: "2rem",
                      alignItems: "center",
                    }}
                  >
                    {/* Coluna esquerda - Texto */}
                    <div>
                      <h1 className="hero-title" style={{ textAlign: "left" }}>
                        Atesteme
                      </h1>
                      <p
                        className="hero-description"
                        style={{ textAlign: "left" }}
                      >
                        Plataforma de inclusão e educação digital. Avaliamos,
                        desenvolvemos e certificamos suas competências digitais.
                      </p>
                      <div style={{ textAlign: "left" }}>
                        <a
                          href="https://atesteme.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn"
                        >
                          Saiba mais
                        </a>
                      </div>
                    </div>

                    {/* Coluna direita - Imagem (apenas desktop) */}
                    <div
                      style={{
                        display: "none",
                        borderRadius: "12px",
                        overflow: "hidden",
                        boxShadow: "0 12px 32px rgba(0, 0, 0, 0.3)",
                      }}
                      className="hero-image-desktop"
                    >
                      <img
                        src={atestemeImage}
                        alt="Programa Atesteme"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 - Programa PROSAEB */}
          <SwiperSlide>
            <div className="hero-slide">
              <div
                className="hero-overlay"
                style={{
                  background:
                    "linear-gradient(135deg, rgb(36 142 194) 0%, rgb(39 111 151) 50%, rgb(43 73 97) 100%)",
                }}
              />
              <div
                className="hero-content"
                style={{ position: "relative", zIndex: 2 }}
              >
                <div className="container">
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr",
                      gap: "2rem",
                      alignItems: "center",
                    }}
                  >
                    {/* Coluna esquerda - Texto */}
                    <div>
                      <h1 className="hero-title" style={{ textAlign: "left" }}>
                        PROSAEB
                      </h1>
                      <p
                        className="hero-description"
                        style={{ textAlign: "left" }}
                      >
                        Formação e qualificação para as Avaliações do SAEB. Uma
                        iniciativa transformadora para sua rede municipal de
                        ensino.
                      </p>
                      <div style={{ textAlign: "left" }}>
                        <a
                          href="https://prosaeb.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn"
                        >
                          Saiba mais
                        </a>
                      </div>
                    </div>

                    {/* Coluna direita - Imagem (apenas desktop) */}
                    <div
                      style={{
                        display: "none",
                        borderRadius: "12px",
                        overflow: "hidden",
                        boxShadow: "0 12px 32px rgba(0, 0, 0, 0.3)",
                      }}
                      className="hero-image-desktop"
                    >
                      <img
                        src={prosaebImage}
                        alt="Programa PROSAEB"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 - Programa  Município mais Seguro */}
          <SwiperSlide>
            <div className="hero-slide">
              <div
                className="hero-overlay"
                style={{
                  background:
                    "linear-gradient(135deg, #050A30 0%, #10217d 50%, #1b3bbb 100%)",
                }}
              />
              <div
                className="hero-content"
                style={{ position: "relative", zIndex: 2 }}
              >
                <div className="container">
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr",
                      gap: "2rem",
                      alignItems: "center",
                    }}
                  >
                    {/* Coluna esquerda - Texto */}
                    <div>
                      <h1 className="hero-title" style={{ textAlign: "left" }}>
                        Município mais Seguro
                      </h1>
                      <p
                        className="hero-description"
                        style={{ textAlign: "left" }}
                      >
                        Uma oportunidade estratégica para municípios
                        estruturarem políticas públicas de segurança.
                      </p>
                      <div style={{ textAlign: "left" }}>
                        <a
                          href="https://institutoverbus.com.br/programas/maisseguranca"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn"
                        >
                          Saiba mais
                        </a>
                      </div>
                    </div>

                    {/* Coluna direita - Imagem (apenas desktop) */}
                    <div
                      style={{
                        display: "none",
                        borderRadius: "12px",
                        overflow: "hidden",
                        boxShadow: "0 12px 32px rgba(0, 0, 0, 0.3)",
                      }}
                      className="hero-image-desktop"
                    >
                      <img
                        src={imgMunicipio}
                        alt="Programa Município mais Seguro"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* Bloco 2 - Serviços Resumidos com Links */}
      <section className="section" id="servicos">
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h2 className="section-title color-white ">Nossos Serviços</h2>
            <p className="section-subtitle color-white">
              Conheça nossas especializações na área pedagógica
            </p>
          </ScrollAnimation>

          <div className="services-cards-grid">
            {/* Card Cursos */}
            <ScrollAnimation variant="fade-in-up" delay={0.1} duration={0.7}>
              <div
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    fontSize: "3rem",
                    marginBottom: "1rem",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <BookOpen
                    size={48}
                    className="text-accent"
                    style={{ color: "var(--accent)" }}
                  />
                </div>
                <h3 className="card-title">Cursos</h3>
                <p className="card-description">
                  Cursos presenciais com foco em atendimento e vendas,
                  desenvolvidos por mestres e especialistas
                </p>
                <Link
                  to="/cursos"
                  className="btn"
                  style={{ marginTop: "auto" }}
                >
                  Ver cursos
                </Link>
              </div>
            </ScrollAnimation>

            {/* Card Palestras */}
            <ScrollAnimation variant="fade-in-up" delay={0.25} duration={0.7}>
              <div
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    fontSize: "3rem",
                    marginBottom: "1rem",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Mic
                    size={48}
                    className="text-accent"
                    style={{ color: "var(--accent)" }}
                  />
                </div>
                <h3 className="card-title">Palestras</h3>
                <p className="card-description">
                  Palestras educacionais e corporativas que inspiram e geram
                  resultados reais
                </p>
                <Link
                  to="/palestras"
                  className="btn"
                  style={{ marginTop: "auto" }}
                >
                  Ver palestras
                </Link>
              </div>
            </ScrollAnimation>

            {/* Card Workshops */}
            <ScrollAnimation variant="fade-in-up" delay={0.4} duration={0.7}>
              <div
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    fontSize: "3rem",
                    marginBottom: "1rem",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Target
                    size={48}
                    className="text-accent"
                    style={{ color: "var(--accent)" }}
                  />
                </div>
                <h3 className="card-title">Workshops</h3>
                <p className="card-description">
                  Modelo Mágico de Atendimento Excelente - Metodologia prática e
                  transformadora
                </p>
                <Link
                  to="/workshops"
                  className="btn"
                  style={{ marginTop: "auto" }}
                >
                  Ver workshops
                </Link>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Bloco 3 - Quem Somos (Resumo + Link) */}
      <section
        className="section"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="container">
          <ScrollAnimation variant="fade-in">
            <h2 className="section-title">Instituto Verbus</h2>
          </ScrollAnimation>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "3rem",
              alignItems: "center",
              marginTop: "2rem",
            }}
          >
            <ScrollAnimation variant="slide-in-left" delay={0.2} duration={0.8}>
              <div>
                <p
                  className="section-subtitle"
                  style={{
                    maxWidth: "100%",
                    textAlign: "left",
                    marginBottom: "1.5rem",
                  }}
                >
                  Somos uma organização especializada no desenvolvimento de
                  pessoas (professores, gestores, gerentes, supervisores e
                  colaboradores) do mundo educacional e corporativo.
                </p>
                <p
                  className="section-subtitle"
                  style={{
                    maxWidth: "100%",
                    textAlign: "left",
                    marginBottom: "1.5rem",
                  }}
                >
                  Realizamos palestras, oficinas, workshops, treinamentos,
                  assessorias e eventos de capacitação.
                </p>
                <p
                  className="section-subtitle"
                  style={{
                    maxWidth: "100%",
                    textAlign: "left",
                    marginBottom: "1.5rem",
                  }}
                >
                  Temos como propósito ajudar pessoas a transformar suas
                  competências em habilidades
                </p>
                <div>
                  <Link to="/quem-somos" className="btn">
                    Conheça o Instituto Verbus
                  </Link>
                </div>
              </div>
            </ScrollAnimation>
            <ScrollAnimation
              variant="slide-in-right"
              delay={0.2}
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
                  src={equipeVerbusImage}
                  alt="Equipe Instituto Verbus"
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

      {/* DIV PROVISÓRIA - Espaçamento entre Quem Somos e Redes Sociais */}
      <div style={{ padding: "3rem 0" }}></div>

      {/* Bloco 5 - Redes Sociais */}
      <section
        className="section"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="container">
          <h2 className="section-title">Acompanhe nossas redes sociais</h2>
          <p className="section-subtitle">
            Fique por dentro das novidades, conteúdos e eventos do Instituto
            Verbus
          </p>
          <div
            className="social-links"
            style={{
              justifyContent: "center",
              fontSize: "2.5rem",
              gap: "2rem",
            }}
          >
            <a
              href="https://www.facebook.com/institutoverbus/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Facebook"
              title="Facebook"
              style={{ color: "var(--accent)" }}
            >
              <Facebook size={40} />
            </a>
            <a
              href="https://www.instagram.com/institutoverbus/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Instagram"
              title="Instagram"
              style={{ color: "var(--accent)" }}
            >
              <Instagram size={40} />
            </a>
            <a
              href="https://br.linkedin.com/in/instituto-verbus-b46590183"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
              style={{ color: "var(--accent)" }}
            >
              <Linkedin size={40} />
            </a>
            {/* <a href="#" className="social-link" aria-label="YouTube" title="YouTube" style={{ color: 'var(--accent)' }}>
              <Youtube size={40} />
            </a> */}
          </div>
        </div>
      </section>
    </div>
  );
}
