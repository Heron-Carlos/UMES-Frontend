import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { ORG_INFO } from '../../utils/constants';
import './GremioPage.css';

const MOVEMENT = [
  {
    id: 'gremio',
    label: 'Grêmio Estudantil',
    title: 'A organização democrática dentro da escola',
    text: 'O Grêmio Estudantil é a entidade dos alunos em cada escola. Representa a turma perante a direção, organiza atividades culturais e esportivas, defende direitos e forma lideranças. É um direito garantido pela Lei nº 7.398/1985.',
    image: '/gremio/encontro-quadra.jpg',
    alt: 'Estudantes reunidos na escola com a UMES Betim',
  },
  {
    id: 'umes',
    label: 'UMES Betim',
    title: 'A união municipal que articula os grêmios',
    text: 'A UMES Betim é a União Municipal dos Estudantes de Betim. Ela conecta os grêmios das escolas, leva as demandas estudantis à cidade e fortalece a rede local com formação, mobilização e o programa da Carteirinha Estudantil.',
    image: '/gremio/umes-bandeira.jpg',
    alt: 'Estudantes com a bandeira da UMES Betim',
    reverse: true,
  },
  {
    id: 'ujs',
    label: 'UJS',
    title: 'Juventude organizada transformando a realidade',
    text: 'A UJS (União da Juventude Socialista) atua lado a lado com o movimento estudantil. Em Betim, UMES e UJS caminham juntas em congressos, campanhas, formações e lutas por educação pública de qualidade.',
    image: '/gremio/extra-1.jpg',
    alt: 'Ato da UJS e UMES Betim nas ruas',
  },
];

const GALLERY_FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'congressos', label: 'Congressos' },
  { id: 'atos', label: 'Atos e lutas' },
  { id: 'formacoes', label: 'Formações' },
  { id: 'encontros', label: 'Encontros' },
];

const GALLERY = [
  {
    src: '/gremio/hero.jpg',
    title: '10º Congresso da UMES Betim',
    category: 'congressos',
    featured: true,
  },
  {
    src: '/gremio/protesto-placas.jpg',
    title: 'Mobilização pelas escolas',
    category: 'atos',
    featured: true,
  },
  {
    src: '/gremio/conune.jpg',
    title: 'Delegação no congresso da UNE',
    category: 'congressos',
  },
  {
    src: '/gremio/bandeiras-evento.jpg',
    title: 'UMES, UJS, UBES e IFMG juntos',
    category: 'encontros',
  },
  {
    src: '/gremio/encontro-quadra.jpg',
    title: 'Encontro na escola',
    category: 'encontros',
  },
  {
    src: '/gremio/protesto-escola.jpg',
    title: 'Ato contra a militarização',
    category: 'atos',
  },
  {
    src: '/gremio/palco-betim.jpg',
    title: 'Representação na Prefeitura',
    category: 'encontros',
  },
  {
    src: '/gremio/atividade-mural.jpg',
    title: 'Atividade coletiva na cidade',
    category: 'formacoes',
  },
  {
    src: '/gremio/congresso-ubes.jpg',
    title: 'Congresso da UBES',
    category: 'congressos',
  },
  {
    src: '/gremio/umes-ifmg.jpg',
    title: 'Estudantes do IFMG com a UMES',
    category: 'encontros',
  },
  {
    src: '/gremio/formacao.jpg',
    title: 'Formação de lideranças',
    category: 'formacoes',
  },
  {
    src: '/gremio/assembleia.jpg',
    title: 'Assembleia estudantil',
    category: 'atos',
  },
  {
    src: '/gremio/equipe-ujs.jpg',
    title: 'Juventude da UJS',
    category: 'formacoes',
  },
  {
    src: '/gremio/grupo-interno.jpg',
    title: 'Reunião do movimento',
    category: 'formacoes',
  },
  {
    src: '/gremio/extra-1.jpg',
    title: 'UMES e UJS nas ruas',
    category: 'atos',
  },
  {
    src: '/gremio/extra-3.jpg',
    title: 'Ação coletiva em Betim',
    category: 'encontros',
  },
  {
    src: '/gremio/extra-4.jpg',
    title: 'Rede estudantil em atividade',
    category: 'encontros',
  },
  {
    src: '/gremio/extra-6.jpg',
    title: 'Conferência estadual de juventudes',
    category: 'congressos',
  },
];

const WHY_JOIN = [
  {
    title: 'Faça sua voz ser ouvida',
    desc: 'Leve as demandas da sua escola e da juventude de Betim a quem precisa escutar.',
    image: '/gremio/assembleia.jpg',
    alt: 'Estudantes em assembleia com faixas',
  },
  {
    title: 'Desenvolva liderança',
    desc: 'Aprenda a organizar, negociar, comunicar e construir coletivamente.',
    image: '/gremio/formacao.jpg',
    alt: 'Formação de lideranças estudantis',
  },
  {
    title: 'Viva a escola com mais vida',
    desc: 'Semanas culturais, campeonatos, festas e projetos nascem do grêmio.',
    image: '/gremio/encontro-quadra.jpg',
    alt: 'Encontro de estudantes na escola',
  },
  {
    title: 'Defenda direitos',
    desc: 'O grêmio é o canal oficial de diálogo com a gestão escolar.',
    image: '/gremio/protesto-escola.jpg',
    alt: 'Ato em defesa da educação',
  },
  {
    title: 'Construa solidariedade',
    desc: 'Campanhas, apoio mútuo e ações sociais fortalecem a comunidade escolar.',
    image: '/gremio/extra-1.jpg',
    alt: 'Ação coletiva da UMES e UJS',
  },
  {
    title: 'Conecte-se ao movimento nacional',
    desc: 'Via UMES Betim você se articula com UBES, UNE e a juventude organizada.',
    image: '/gremio/conune.jpg',
    alt: 'Delegação em congresso nacional',
  },
];

const STEPS = [
  {
    num: '1',
    title: 'Converse com seus colegas',
    desc: 'Reúna estudantes interessados e levantem as necessidades da escola.',
  },
  {
    num: '2',
    title: 'Forme a Comissão Pró-Grêmio',
    desc: 'Organize a fundação: estatuto, comunicação e preparação das eleições.',
  },
  {
    num: '3',
    title: 'Redija o Estatuto',
    desc: 'Defina objetivos, estrutura, eleições e como as decisões serão tomadas.',
  },
  {
    num: '4',
    title: 'Realize a Assembleia de Fundação',
    desc: 'Aprove o estatuto com os estudantes e registre tudo em ata.',
  },
  {
    num: '5',
    title: 'Eleja a Diretoria',
    desc: 'Organize as eleições, as chapas concorrem e a diretoria assume o mandato.',
  },
  {
    num: '6',
    title: 'Filie-se à UMES Betim',
    desc: 'Formalize a filiação, receba formação e integre a rede municipal.',
  },
];

export default function GremioPage() {
  const [galleryFilter, setGalleryFilter] = useState('todos');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const featuredPhotos = GALLERY.filter((photo) => photo.featured);
  const filteredPhotos =
    galleryFilter === 'todos'
      ? GALLERY
      : GALLERY.filter((photo) => photo.category === galleryFilter);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') {
        setLightboxIndex((current) => (current + 1) % filteredPhotos.length);
      }
      if (event.key === 'ArrowLeft') {
        setLightboxIndex(
          (current) => (current - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  return (
    <>
      <Header />
      <main className="gremio-page">
        <section className="gremio-hero">
          <img
            src="/gremio/hero.jpg"
            alt=""
            className="gremio-hero__bg"
            aria-hidden="true"
          />
          <div className="gremio-hero__overlay" />
          <div className="container gremio-hero__inner">
            <span className="gremio-hero__tag">UMES Betim · UJS · Grêmios</span>
            <h1 className="gremio-hero__title">
              O movimento estudantil que organiza Betim
            </h1>
            <p className="gremio-hero__subtitle">
              Conheça o Grêmio Estudantil, a UMES Betim e a UJS — a rede que forma
              lideranças, disputa educação pública de qualidade e conecta as escolas da cidade.
            </p>
            <div className="gremio-hero__actions">
              <a href="#movimento" className="btn btn--lg gremio-hero__cta-primary">
                Conhecer o movimento
              </a>
              <a href="#como-participar" className="btn btn--lg gremio-hero__cta-ghost">
                Quero participar
              </a>
            </div>
          </div>
        </section>

        <section className="gremio-strip">
          <div className="container gremio-strip__grid">
            <div>
              <strong>Grêmio</strong>
              <span>Dentro de cada escola</span>
            </div>
            <div>
              <strong>UMES Betim</strong>
              <span>Articulação municipal</span>
            </div>
            <div>
              <strong>UJS</strong>
              <span>Juventude em luta</span>
            </div>
            <div>
              <strong>UBES / UNE</strong>
              <span>Conexão nacional</span>
            </div>
          </div>
        </section>

        <section id="movimento" className="gremio-section gremio-section--white">
          <div className="container">
            <p className="section__tag">ENTENDA O MOVIMENTO</p>
            <h2 className="gremio-section__title">
              Grêmio, UMES e UJS: cada um com seu papel
            </h2>
            <p className="gremio-section__lead">
              São espaços diferentes, mas conectados. Juntos, eles fazem a representação
              estudantil sair da sala de aula e chegar à cidade — e ao Brasil.
            </p>

            <div className="gremio-stories">
              {MOVEMENT.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className={`gremio-story${item.reverse ? ' gremio-story--reverse' : ''}`}
                >
                  <div className="gremio-story__media">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <div className="gremio-story__content">
                    <span className="gremio-story__label">{item.label}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="gremio-section gremio-section--soft">
          <div className="container">
            <p className="section__tag">NAS RUAS E NAS ESCOLAS</p>
            <h2 className="gremio-section__title gremio-section__title--center">
              O movimento em imagens
            </h2>
            <p className="gremio-section__subtitle">
              Uma seleção do que a UMES Betim e a juventude organizada fazem na prática:
              congressos, atos, formações e encontros nas escolas.
            </p>

            <div className="gremio-featured">
              {featuredPhotos.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  className="gremio-featured__card"
                  onClick={() => {
                    setGalleryFilter('todos');
                    setLightboxIndex(GALLERY.findIndex((item) => item.src === photo.src));
                  }}
                  aria-label={`Abrir foto: ${photo.title}`}
                >
                  <img src={photo.src} alt={photo.title} loading="lazy" />
                  <div className="gremio-featured__meta">
                    <span>
                      {GALLERY_FILTERS.find((filter) => filter.id === photo.category)?.label}
                    </span>
                    <strong>{photo.title}</strong>
                  </div>
                </button>
              ))}
            </div>

            <div className="gremio-gallery-toolbar" role="tablist" aria-label="Filtrar fotos">
              {GALLERY_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={galleryFilter === filter.id}
                  className={`gremio-gallery-toolbar__btn${
                    galleryFilter === filter.id ? ' is-active' : ''
                  }`}
                  onClick={() => {
                    setGalleryFilter(filter.id);
                    setLightboxIndex(null);
                  }}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="gremio-gallery">
              {filteredPhotos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  className="gremio-gallery__item"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Abrir foto: ${photo.title}`}
                >
                  <img src={photo.src} alt={photo.title} loading="lazy" />
                  <span className="gremio-gallery__caption">
                    <em>
                      {GALLERY_FILTERS.find((filter) => filter.id === photo.category)?.label}
                    </em>
                    <strong>{photo.title}</strong>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="gremio-section gremio-section--white">
          <div className="container">
            <p className="section__tag">MOTIVAÇÃO</p>
            <h2 className="gremio-section__title gremio-section__title--center">
              Por que participar do grêmio?
            </h2>
            <div className="gremio-benefits">
              {WHY_JOIN.map((item) => (
                <article key={item.title} className="gremio-benefit">
                  <div className="gremio-benefit__media">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <div className="gremio-benefit__body">
                    <h3 className="gremio-benefit__title">{item.title}</h3>
                    <p className="gremio-benefit__desc">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="como-participar" className="gremio-section gremio-section--gray">
          <div className="container">
            <p className="section__tag">PASSO A PASSO</p>
            <h2 className="gremio-section__title gremio-section__title--center">
              Como fundar o grêmio da sua escola
            </h2>
            <p className="gremio-section__subtitle">
              Qualquer estudante pode começar. Não é necessária autorização da direção —
              é um direito garantido em lei.
            </p>
            <div className="gremio-steps">
              {STEPS.map((step) => (
                <div key={step.num} className="gremio-step">
                  <div className="gremio-step__num">{step.num}</div>
                  <div className="gremio-step__body">
                    <h3 className="gremio-step__title">{step.title}</h3>
                    <p className="gremio-step__desc">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gremio-section gremio-section--teal">
          <div className="container gremio-legal">
            <h2 className="gremio-section__title gremio-section__title--center gremio-section__title--white">
              Direito garantido por lei
            </h2>
            <p className="gremio-legal__text">
              A criação de grêmios estudantis é assegurada pela <strong>Lei Federal nº 7.398/1985</strong>.
              Nenhuma escola pode impedir ou dificultar a organização dos estudantes.
            </p>
            <div className="gremio-legal__box">
              <p className="gremio-legal__quote">
                "Aos estudantes dos estabelecimentos de ensino de 1º e 2º graus é assegurada a
                organização de Grêmios Estudantis como entidades autônomas representativas dos
                interesses dos estudantes secundaristas."
              </p>
              <span className="gremio-legal__source">— Lei nº 7.398, de 4 de novembro de 1985</span>
            </div>
          </div>
        </section>

        <section className="gremio-cta-section">
          <div className="container gremio-cta-inner">
            <h2 className="gremio-cta__title">Pronto para se organizar?</h2>
            <p className="gremio-cta__sub">
              Fale com a UMES Betim. Ajudamos a fundar o grêmio, formar lideranças e integrar
              sua escola à rede estudantil municipal.
            </p>
            <div className="gremio-cta__btns">
              <a
                href={`mailto:${ORG_INFO.email}`}
                className="btn btn--lg gremio-cta__btn-primary"
              >
                Escrever para {ORG_INFO.email}
              </a>
              <Link to="/cadastro" className="btn btn--lg gremio-cta__btn-ghost">
                Solicitar Carteirinha
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {lightboxIndex !== null && (
        <div
          className="gremio-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização da foto"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="gremio-lightbox__close"
            aria-label="Fechar"
            onClick={() => setLightboxIndex(null)}
          >
            ×
          </button>
          <button
            type="button"
            className="gremio-lightbox__nav gremio-lightbox__nav--prev"
            aria-label="Foto anterior"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex(
                (current) => (current - 1 + filteredPhotos.length) % filteredPhotos.length
              );
            }}
          >
            ‹
          </button>
          <img
            src={filteredPhotos[lightboxIndex].src}
            alt={filteredPhotos[lightboxIndex].title}
            className="gremio-lightbox__image"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="gremio-lightbox__nav gremio-lightbox__nav--next"
            aria-label="Próxima foto"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex((current) => (current + 1) % filteredPhotos.length);
            }}
          >
            ›
          </button>
          <p className="gremio-lightbox__caption">{filteredPhotos[lightboxIndex].title}</p>
        </div>
      )}
    </>
  );
}
