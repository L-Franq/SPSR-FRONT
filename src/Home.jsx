import { useState } from "react";
// import { Link } from 'react-router-dom';
import styles from "./home.module.css";
import {
  FaShieldHalved,
  FaXmark,
  FaBars,
  FaRightToBracket,
  FaSatelliteDish,
  FaTriangleExclamation,
  FaUserShield,
  FaFireExtinguisher,
  FaTruckMedical,
  FaCircleCheck,
  FaLocationDot,
  FaCarBurst,
  FaCloudShowersHeavy,
  FaRoadBarrier,
  FaUsersViewfinder,
  FaArrowRight,
  FaCalendar,
  FaChevronRight,
  FaEnvelope,
  FaHeadset,
  FaPaperPlane,
} from "react-icons/fa6";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormStatus(
      "Mensagem enviada com sucesso! A equipa SAPAR agradece o seu contributo.",
    );
    e.target.reset();
    setTimeout(() => setFormStatus(""), 5000);
  };

  return (
    <div className={styles.sapar_home}>
      {/* NAVBAR MINIMALISTA */}
      <header className={styles.sapar_navbar}>
        <div className={`${styles.sapar_container} ${styles.nav_content}`}>
          <a href="#inicio" className={styles.sapar_logo}>
            <FaShieldHalved className={styles.logo_icon} />
            <div className={styles.logo_text}>
              <span className={styles.logo_title}>SAPAR</span>
              <span className={styles.logo_sub}>Angola Segura</span>
            </div>
          </a>

          <button
            className={styles.mobile_menu_btn}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>

          <nav
            className={`${styles.sapar_nav_links} ${menuOpen ? styles.active : ""}`}
          >
            <a href="#sobre" onClick={() => setMenuOpen(false)}>
              Sobre Nós
            </a>
            <a href="#monitoramento" onClick={() => setMenuOpen(false)}>
              Monitoramento
            </a>
            <a href="#noticias" onClick={() => setMenuOpen(false)}>
              Notícias
            </a>
            <a href="#contacto" onClick={() => setMenuOpen(false)}>
              Contacto
            </a>
            <a href="/login" className={styles.btn_login_nav}>
              <FaRightToBracket /> Entrar
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION COM VÍDEO DE TRÁFEGO EM ANGOLA */}
      <section id="inicio" className={styles.sapar_hero}>
        <video
          className={styles.hero_video_bg}
          autoPlay
          loop
          muted
          playsInline
          poster="/road_foto.jpg"
        >
          <source src="/road_video_large.mp4" type="video/mp4" />O seu
          navegador não suporta vídeos HTML5.
        </video>
        <div className={styles.hero_overlay}></div>

        <div
          className={`${styles.sapar_container} ${styles.hero_content} animate__animated animate__fadeInUp`}
        >
          <span className={styles.hero_badge}>
            <FaSatelliteDish /> Vigilância Rodoviária Colaborativa
          </span>
          <h1 className={styles.hero_title}>
            Sistema de Alertas e Prevenção de Acidentes Rodoviários
          </h1>
          <p className={styles.hero_slogan}>“Nós por estradas mais seguras”</p>
          <p className={styles.hero_description}>
            Uma rede inteligente que une automobilistas e as forças de defesa e
            segurança de Angola na prevenção de sinistros, monitorização
            climática e reporte imediato do estado das vias.
          </p>

          <div className={styles.hero_cta_group}>
            <a href="/login" className={styles.btn_primary}>
              <FaTriangleExclamation /> Reportar ou Consultar Alertas
            </a>
            <a href="#sobre" className={styles.btn_secondary}>
              Conhecer a Plataforma
            </a>
          </div>
        </div>
      </section>

      {/* BARRA DE INTEGRAÇÃO INSTITUCIONAL (ANGOLA) */}
      <section className={styles.sapar_institutions}>
        <div className={styles.sapar_container}>
          <p className={styles.institutions_label}>
            Articulação Nacional de Segurança e Resposta Rápida em Angola
          </p>
          <div className={styles.institutions_grid}>
            <div
              className={`${styles.institution_card} animate__animated animate__fadeIn`}
            >
              <FaUserShield className={styles.inst_icon} />
              <div>
                <h3>PNA</h3>
                <span>Polícia Nacional de Angola</span>
              </div>
            </div>
            <div
              className={`${styles.institution_card} animate__animated animate__fadeIn`}
            >
              <FaFireExtinguisher className={styles.inst_icon} />
              <div>
                <h3>SPCB</h3>
                <span>Serviço de Protecção Civil e Bombeiros</span>
              </div>
            </div>
            <div
              className={`${styles.institution_card} animate__animated animate__fadeIn`}
            >
              <FaTruckMedical className={styles.inst_icon} />
              <div>
                <h3>INEMA</h3>
                <span>Instituto Nacional de Emergências Médicas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE NÓS + VISUALIZAÇÃO REAL DAS ESTRADAS */}
      <section id="sobre" className={styles.sapar_about}>
        <div className={`${styles.sapar_container} ${styles.about_grid}`}>
          <div
            className={`${styles.about_text} animate__animated animate__fadeInLeft`}
          >
            <span className={styles.section_tag}>Sobre o SAPAR</span>
            <h2>Monitoramento conjunto entre cidadãos e autoridades</h2>
            <p>
              O <strong>SAPAR</strong> nasce da necessidade de transformar cada
              condutor num agente ativo da segurança rodoviária em Angola.
              Através de dados partilhados em tempo real, criamos uma ponte
              direta entre a comunidade automobilística e as equipas de
              intervenção no terreno.
            </p>
            <ul className={styles.about_checklist}>
              <li>
                <FaCircleCheck className={styles.checklist_icon} />
                <span>
                  <strong>Reportar:</strong> Registe acidentes, buracos na via,
                  bloqueios ou veículos avariados em segundos.
                </span>
              </li>
              <li>
                <FaCircleCheck className={styles.checklist_icon} />
                <span>
                  <strong>Atualizar:</strong> Confirme a resolução de
                  ocorrências e mantenha o mapa sempre fiável.
                </span>
              </li>
              <li>
                <FaCircleCheck className={styles.checklist_icon} />
                <span>
                  <strong>Contribuir:</strong> Ajude outros condutores a
                  evitarem zonas de risco e condições climáticas adversas.
                </span>
              </li>
            </ul>
          </div>

          <div
            className={`${styles.about_media_wrapper} animate__animated animate__fadeInRight`}
          >
            <div className={styles.media_main_card}>
              <img
                src="/road_foto.jpg"
                alt="Tráfego e infraestrutura rodoviária em Angola"
                className={styles.about_img_main}
              />
              <div className={styles.media_caption}>
                <FaLocationDot className={styles.caption_icon} /> Monitorização
                contínua nas principais artérias nacionais
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PILARES DE MONITORAMENTO (ALERTAS, CLIMA, ESTADO DAS VIAS) */}
      <section id="monitoramento" className={styles.sapar_features}>
        <div className={styles.sapar_container}>
          <div className={styles.section_header}>
            <span className={styles.section_tag}>Inteligência Coletiva</span>
            <h2>O que monitoramos em tempo real</h2>
            <p>
              Informação crítica para decisões seguras antes e durante a sua
              viagem.
            </p>
          </div>

          <div className={styles.features_grid}>
            <div className={styles.feature_card}>
              <div className={styles.feature_icon}>
                <FaCarBurst />
              </div>
              <h3>Alertas de Acidentes</h3>
              <p>
                Notificações imediatas de colisões e atropelamentos, agilizando
                o despacho do INEMA, SPCB e PNA e prevenindo engarrafamentos
                secundários.
              </p>
            </div>

            <div className={styles.feature_card}>
              <div className={styles.feature_icon}>
                <FaCloudShowersHeavy />
              </div>
              <h3>Situações Climáticas</h3>
              <p>
                Avisos sobre chuvas intensas, neblina densa, baixa visibilidade
                e pistas escorregadias nas estradas nacionais e
                interprovinciais.
              </p>
            </div>

            <div className={styles.feature_card}>
              <div className={styles.feature_icon}>
                <FaRoadBarrier />
              </div>
              <h3>Estado das Vias</h3>
              <p>
                Mapeamento colaborativo de obras, ravinas, vias alagadas, falta
                de iluminação pública e sinalização danificada.
              </p>
            </div>

            <div className={styles.feature_card}>
              <div className={styles.feature_icon}>
                <FaUsersViewfinder />
              </div>
              <h3>Comunidade Ativa</h3>
              <p>
                Sistema de validação comunitária onde os próprios automobilistas
                atualizam a gravidade e a desobstrução das estradas.
              </p>
            </div>
          </div>

          {/* SECÇÃO DE VÍDEO SECUNDÁRIO (FLUIDEZ E PREVENÇÃO) */}
          <div className={styles.video_showcase}>
            <div className={styles.video_showcase_info}>
              <h3>Prevenção começa com informação</h3>
              <p>
                Acompanhe o comportamento do tráfego e planeie os seus trajetos
                com antecedência. Ao partilhar o que vê na estrada, protege
                vidas.
              </p>
              <a href="/login" className={styles.btn_primary}>
                <FaArrowRight /> Aceder ao Painel de Controlo
              </a>
            </div>
            <div className={styles.video_showcase_player}>
              <video
                controls
                muted
                loop
                playsInline
                poster="/road_foto_1.jpg"
              >
                <source
                  src="/road_video_medium.mp4"
                  type="video/mp4"
                />
                O seu navegador não suporta vídeos HTML5.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* SECÇÃO DE NOTÍCIAS E BOLETINS */}
      <section id="noticias" className={styles.sapar_news}>
        <div className={styles.sapar_container}>
          <div className={styles.section_header}>
            <span className={styles.section_tag}>Atualidade Rodoviária</span>
            <h2>Notícias e Comunicados Oficiais</h2>
            <p>
              Acompanhe campanhas de sensibilização, balanços e avisos das
              autoridades.
            </p>
          </div>

          <div className={styles.news_grid}>
            <article className={styles.news_card}>
              <div className={styles.news_img_box}>
                <img
                  src="/road_foto_1.jpg"
                  alt="Operação de segurança rodoviária em Angola"
                />
                <span className={styles.news_category}>Prevenção</span>
              </div>
              <div className={styles.news_body}>
                <span className={styles.news_date}>
                  <FaCalendar /> Novembro 2026
                </span>
                <h3>
                  Reforço da fiscalização preventiva nos eixos estruturantes de
                  Luanda
                </h3>
                <p>
                  A PNA e o SPCB intensificam a monitorização nos períodos de
                  maior fluxo automóvel para reduzir a sinistralidade.
                </p>
                <a href="#noticias" className={styles.news_link}>
                  Ler comunicado <FaChevronRight />
                </a>
              </div>
            </article>

            <article className={styles.news_card}>
              <div className={styles.news_img_box}>
                <img
                  src="/road_foto.jpg"
                  alt="Monitoramento climático nas estradas"
                />
                <span className={styles.news_category}>Clima & Via</span>
              </div>
              <div className={styles.news_body}>
                <span className={styles.news_date}>
                  <FaCalendar /> Novembro 2026
                </span>
                <h3>
                  Época chuvosa: recomendações essenciais para condução
                  defensiva
                </h3>
                <p>
                  Saiba como reportar pontos de acumulação de água e manter a
                  distância de segurança em piso molhado.
                </p>
                <a href="#noticias" className={styles.news_link}>
                  Ler comunicado <FaChevronRight />
                </a>
              </div>
            </article>

            <article
              className={`${styles.news_card} ${styles.news_card_highlight}`}
            >
              <div className={styles.news_body}>
                <span className={styles.news_category_alt}>
                  Emergência Nacional
                </span>
                <h3>Terminais de Socorro Integrado</h3>
                <p>
                  Em caso de emergência grave na via pública, acione
                  imediatamente os serviços oficiais ou emita um alerta crítico
                  no SAPAR:
                </p>
                <ul className={styles.emergency_numbers}>
                  <li>
                    <strong>113</strong> — Polícia Nacional (PNA)
                  </li>
                  <li>
                    <strong>115</strong> — Bombeiros (SPCB)
                  </li>
                  <li>
                    <strong>116</strong> — Emergências Médicas (INEMA)
                  </li>
                </ul>
                <a href="/login" className={styles.btn_outline_light}>
                  Criar Conta Gratuita
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* DEIXAR MENSAGEM / CONTACTO */}
      <section id="contacto" className={styles.sapar_contact}>
        <div className={`${styles.sapar_container} ${styles.contact_grid}`}>
          <div className={styles.contact_info}>
            <span className={styles.section_tag}>Fale Connosco</span>
            <h2>Deixe a sua mensagem ou sugestão</h2>
            <p>
              Tem alguma dúvida sobre o funcionamento do SAPAR, proposta de
              parceria institucional ou feedback sobre a plataforma?
              Escreva-nos.
            </p>
            <div className={styles.contact_details}>
              <div className={styles.contact_item}>
                <FaLocationDot className={styles.contact_icon} />
                <span>Luanda, República de Angola</span>
              </div>
              <div className={styles.contact_item}>
                <FaEnvelope className={styles.contact_icon} />
                <span>contacto@sapar.ao</span>
              </div>
              <div className={styles.contact_item}>
                <FaHeadset className={styles.contact_icon} />
                <span>Suporte Comunitário 24/7</span>
              </div>
            </div>
          </div>

          <form className={styles.contact_form} onSubmit={handleContactSubmit}>
            <div className={styles.form_group}>
              <label htmlFor="nome">Nome Completo</label>
              <input
                type="text"
                id="nome"
                placeholder="Ex: João Manuel"
                required
              />
            </div>
            <div className={styles.form_group}>
              <label htmlFor="email">E-mail ou Telefone</label>
              <input
                type="text"
                id="email"
                placeholder="Ex: joao@email.com ou +244 9XX XXX XXX"
                required
              />
            </div>
            <div className={styles.form_group}>
              <label htmlFor="assunto">Assunto</label>
              <select id="assunto" defaultValue="sugestao">
                <option value="sugestao">Sugestão de Melhoria</option>
                <option value="parceria">Parceria Institucional</option>
                <option value="suporte">Suporte Técnico</option>
                <option value="outro">Outro Assunto</option>
              </select>
            </div>
            <div className={styles.form_group}>
              <label htmlFor="mensagem">Mensagem</label>
              <textarea
                id="mensagem"
                rows="4"
                placeholder="Escreva aqui a sua mensagem..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className={`${styles.btn_primary} ${styles.btn_full}`}
            >
              <FaPaperPlane /> Enviar Mensagem
            </button>

            {formStatus && (
              <p
                className={`${styles.form_feedback} animate__animated animate__fadeIn`}
              >
                <FaCircleCheck /> {formStatus}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER MINIMALISTA */}
      <footer className={styles.sapar_footer}>
        <div className={`${styles.sapar_container} ${styles.footer_content}`}>
          <div className={styles.footer_brand}>
            <strong>SAPAR</strong> — Sistema de Alertas e Prevenção de Acidentes
            Rodoviários
            <p className={styles.footer_slogan}>
              “Nós por estradas mais seguras”
            </p>
          </div>
          <div className={styles.footer_links}>
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre Nós</a>
            <a href="#monitoramento">Monitoramento</a>
            <a href="#noticias">Notícias</a>
            <a href="/login">Login</a>
          </div>
        </div>
        <div className={styles.footer_bottom}>
          <p>
            &copy; {new Date().getFullYear()} SAPAR Angola. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
