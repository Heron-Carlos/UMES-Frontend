import { Link } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import './AboutPage.css';

const BENEFITS = [
  {
    icon: '🎟️',
    title: 'Meia-entrada garantida',
    description:
      'Com a Lei Federal nº 12.933/2013, estudantes têm direito a 50% de desconto em shows, cinemas, teatros, eventos esportivos e culturais em todo o Brasil.',
  },
  {
    icon: '🚌',
    title: 'Transporte público',
    description:
      'Em diversas cidades, a carteirinha estudantil dá direito a passagens com tarifa reduzida ou gratuidade, conforme a legislação municipal vigente.',
  },
  {
    icon: '📚',
    title: 'Descontos em cursos e livrarias',
    description:
      'Muitas instituições, livrarias e plataformas de ensino oferecem preços especiais mediante apresentação da carteirinha estudantil.',
  },
  {
    icon: '🏛️',
    title: 'Museus e espaços culturais',
    description:
      'Acesso com desconto ou gratuidade em museus, galerias de arte e outros espaços culturais parceiros em todo o Brasil.',
  },
];

const REQUIREMENTS = [
  {
    icon: '📋',
    title: 'Matrícula ativa',
    description: 'Estar regularmente matriculado em instituição de ensino — do Fundamental ao Superior, incluindo cursos técnicos.',
  },
  {
    icon: '🪪',
    title: 'Documento de identidade',
    description: 'RG, CPF ou outro documento oficial com foto para identificação.',
  },
  {
    icon: '📄',
    title: 'Comprovante escolar',
    description: 'Declaração de matrícula ou comprovante de vínculo com a instituição de ensino, emitido em 2024/2025.',
  },
  {
    icon: '📸',
    title: 'Foto 3×4 digital',
    description: 'Foto recente do rosto, fundo branco ou neutro, sem acessórios na cabeça. Ela será impressa na carteirinha.',
  },
];

const LEGAL_ITEMS = [
  {
    law: 'Lei Federal nº 12.933/2013',
    desc: 'Dispõe sobre o benefício do pagamento de meia-entrada para estudantes, e dá outras providências.',
  },
  {
    law: 'Decreto nº 8.537/2015',
    desc: 'Regulamenta a meia-entrada e define os documentos válidos para comprovação da condição de estudante.',
  },
  {
    law: 'Lei Estadual MG nº 19.054/2010',
    desc: 'Garante meia-entrada para estudantes em eventos culturais e esportivos no estado de Minas Gerais.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="about-page">
        {/* Hero */}
        <section className="about-hero">
          <div className="container about-hero__inner">
            <span className="about-hero__tag">UMES Betim</span>
            <h1 className="about-hero__title">O que é a Carteirinha do Estudante?</h1>
            <p className="about-hero__subtitle">
              A Carteirinha Estudantil da UMES Betim é o documento oficial que comprova o vínculo do estudante com a
              sua instituição de ensino, garantindo acesso a uma série de benefícios previstos em lei.
            </p>
            <Link to="/cadastro" className="btn btn--lg about-hero__cta">
              Solicitar minha Carteirinha
            </Link>
          </div>
        </section>

        {/* O que é */}
        <section className="about-section about-section--white">
          <div className="container about-section__inner">
            <div className="about-section__text">
              <h2 className="about-section__title">Entenda o Documento</h2>
              <p>
                A Carteirinha do Estudante é um documento de identificação exclusivo para estudantes, emitido por
                entidades estudantis reconhecidas — como a <strong>UMES (União Municipal dos Estudantes Secundaristas)
                de Betim</strong> —, e tem validade garantida pela legislação brasileira.
              </p>
              <p>
                Ela serve como comprovante da condição de estudante perante estabelecimentos comerciais, instituições
                culturais, de lazer e de transporte, assegurando os benefícios previstos em lei. Cada carteirinha
                possui um <strong>QR Code único</strong> para validação digital, garantindo autenticidade e
                impedindo fraudes.
              </p>
              <p>
                A emissão é feita de forma totalmente online, com análise da documentação pela equipe da UMES Betim.
                Após aprovação, a carteirinha física é produzida e entregue ao estudante, que realiza a ativação pelo
                CPF e código impresso no cartão.
              </p>
            </div>
            <div className="about-section__image-area">
              <div className="about-card-mockup">
                <div className="about-card-mockup__header">
                  <span className="about-card-mockup__org">UMES Betim</span>
                  <span className="about-card-mockup__type">Carteirinha Estudantil</span>
                </div>
                <div className="about-card-mockup__photo-placeholder">
                  <span>📸</span>
                  <p>Foto do<br/>Estudante</p>
                </div>
                <div className="about-card-mockup__info">
                  <span className="about-card-mockup__name">NOME DO ESTUDANTE</span>
                  <span className="about-card-mockup__school">Escola / Instituição</span>
                  <span className="about-card-mockup__cpf">CPF: 000.000.000-00</span>
                </div>
                <div className="about-card-mockup__footer">
                  <span className="about-card-mockup__qr">▣ QR Code</span>
                  <span className="about-card-mockup__validity">Válido: 2025</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quem pode ter */}
        <section className="about-section about-section--gray">
          <div className="container">
            <h2 className="about-section__title about-section__title--center">Quem pode solicitar?</h2>
            <p className="about-section__subtitle">
              Qualquer estudante regularmente matriculado em instituição de ensino, independente do nível ou da rede
              (pública ou privada), pode solicitar a Carteirinha da UMES Betim.
            </p>
            <ul className="about-levels">
              {['Ensino Fundamental (6º ao 9º ano)', 'Ensino Médio', 'Cursos Técnicos / SENAI / SENAC', 'Ensino Superior (Faculdades e Universidades)', 'Pós-graduação e Extensão'].map((level) => (
                <li key={level} className="about-levels__item">
                  <span className="about-levels__icon">✅</span>
                  {level}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Benefícios */}
        <section className="about-section about-section--white">
          <div className="container">
            <h2 className="about-section__title about-section__title--center">Benefícios da Carteirinha</h2>
            <p className="about-section__subtitle">
              Apresentando a carteirinha estudantil da UMES Betim, você garante uma série de vantagens em todo o país.
            </p>
            <div className="about-benefits">
              {BENEFITS.map((b) => (
                <div key={b.title} className="about-benefit-card">
                  <span className="about-benefit-card__icon">{b.icon}</span>
                  <h3 className="about-benefit-card__title">{b.title}</h3>
                  <p className="about-benefit-card__desc">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Documentos necessários */}
        <section className="about-section about-section--teal">
          <div className="container">
            <h2 className="about-section__title about-section__title--center about-section__title--white">
              O que você vai precisar
            </h2>
            <p className="about-section__subtitle about-section__subtitle--white">
              Separe esses documentos antes de iniciar o cadastro para agilizar o processo.
            </p>
            <div className="about-requirements">
              {REQUIREMENTS.map((r) => (
                <div key={r.title} className="about-req-card">
                  <span className="about-req-card__icon">{r.icon}</span>
                  <div>
                    <h3 className="about-req-card__title">{r.title}</h3>
                    <p className="about-req-card__desc">{r.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Base Legal */}
        <section className="about-section about-section--white">
          <div className="container about-legal">
            <h2 className="about-section__title">Base Legal</h2>
            <p className="about-legal__intro">
              Os direitos dos estudantes são garantidos por legislação federal e estadual. Conheça as principais
              normas que amparam o uso da carteirinha estudantil:
            </p>
            <div className="about-legal__list">
              {LEGAL_ITEMS.map((item) => (
                <div key={item.law} className="about-legal__item">
                  <span className="about-legal__law">{item.law}</span>
                  <p className="about-legal__desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="about-cta-section">
          <div className="container about-cta-inner">
            <h2 className="about-cta__title">Pronto para solicitar a sua?</h2>
            <p className="about-cta__sub">
              O processo é 100% online, leva apenas alguns minutos e você recebe sua carteirinha em casa.
            </p>
            <div className="about-cta__btns">
              <Link to="/cadastro" className="btn btn--lg about-cta__btn-primary">
                Solicitar Carteirinha Agora
              </Link>
              <Link to="/status" className="btn btn--lg about-cta__btn-ghost">
                Acompanhar minha Solicitação
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
