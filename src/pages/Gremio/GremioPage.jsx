import { Link } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import './GremioPage.css';

const WHAT_IS = [
  {
    icon: '🏛️',
    title: 'O que é a UMES?',
    text: 'A UMES (União Municipal dos Estudantes Secundaristas) de Betim é a entidade que representa os estudantes do ensino médio, técnico e fundamental do município. Ela é a voz coletiva dos estudantes junto às escolas, prefeitura e sociedade.',
  },
  {
    icon: '🤝',
    title: 'O que é o Grêmio Estudantil?',
    text: 'O Grêmio Estudantil é a organização democrática dentro de cada escola. Ele representa os alunos na relação com a direção, propõe melhorias, organiza eventos, defende direitos e forma lideranças. É garantido por lei em todo o Brasil (Lei nº 7.398/1985).',
  },
  {
    icon: '🗳️',
    title: 'Como se relacionam?',
    text: 'Os Grêmios de cada escola se articulam pela UMES Betim. Quando sua escola tem um grêmio ativo, ela ganha representatividade municipal, acesso a formações, eventos e ao programa de carteirinha estudantil com condições especiais.',
  },
];

const WHY_JOIN = [
  {
    icon: '📢',
    title: 'Faça sua voz ser ouvida',
    desc: 'Participe das decisões da sua escola e do município. Leve as demandas dos estudantes a quem precisa escutar.',
  },
  {
    icon: '🌱',
    title: 'Desenvolva liderança',
    desc: 'O grêmio é escola de vida. Você aprende a organizar, negociar, comunicar e liderar com responsabilidade.',
  },
  {
    icon: '🎉',
    title: 'Organize eventos e atividades',
    desc: 'Festas juninas, semanas culturais, campeonatos, feiras de ciências — o grêmio dá vida à escola.',
  },
  {
    icon: '⚖️',
    title: 'Defenda seus direitos',
    desc: 'Conheça e exija seus direitos como estudante. O grêmio é seu canal oficial de diálogo com a gestão escolar.',
  },
  {
    icon: '🤜🤛',
    title: 'Construa solidariedade',
    desc: 'Ações sociais, campanhas de arrecadação, apoio a colegas — o movimento estudantil une quem quer transformar.',
  },
  {
    icon: '🎓',
    title: 'Conexão com o movimento nacional',
    desc: 'Via UMES Betim, você se conecta à UBES (nacional) e à UNE, participando de congressos, formações e campanhas.',
  },
];

const STEPS = [
  {
    num: '1',
    title: 'Converse com seus colegas',
    desc: 'Reúna pelo menos 5 estudantes interessados e discutam as necessidades da escola. A base de um grêmio é a vontade coletiva.',
  },
  {
    num: '2',
    title: 'Forme a Comissão Pró-Grêmio',
    desc: 'A comissão é responsável por organizar a fundação do grêmio. Ela redige o estatuto, prepara as eleições e comunica os alunos.',
  },
  {
    num: '3',
    title: 'Redija o Estatuto',
    desc: 'O estatuto é o documento que define as regras do grêmio: objetivos, estrutura, como as eleições acontecem e como as decisões são tomadas.',
  },
  {
    num: '4',
    title: 'Realize a Assembleia de Fundação',
    desc: 'Convoque todos os estudantes para uma assembleia. Leia o estatuto, vote sua aprovação e registre tudo em ata.',
  },
  {
    num: '5',
    title: 'Eleja a Diretoria',
    desc: 'Com o estatuto aprovado, organize as eleições. Chapas concorrem, os alunos votam e a diretoria eleita assume o mandato.',
  },
  {
    num: '6',
    title: 'Filie-se à UMES Betim',
    desc: 'Entre em contato conosco para formalizar a filiação, receber suporte, participar de formações e integrar a rede de grêmios de Betim.',
  },
];

export default function GremioPage() {
  return (
    <>
      <Header />
      <main className="gremio-page">

        {/* Hero */}
        <section className="gremio-hero">
          <div className="container gremio-hero__inner">
            <span className="gremio-hero__tag">UMES Betim</span>
            <h1 className="gremio-hero__title">
              Organize-se no <span className="gremio-hero__highlight">Grêmio Estudantil</span>
            </h1>
            <p className="gremio-hero__subtitle">
              O grêmio estudantil é o instrumento democrático dos alunos dentro da escola.
              Conheça a UMES Betim e descubra como fundar ou participar do grêmio da sua escola.
            </p>
            <div className="gremio-hero__actions">
              <a href="#como-participar" className="btn btn--lg gremio-hero__cta-primary">
                Quero participar
              </a>
              <a href="#o-que-e" className="btn btn--lg gremio-hero__cta-ghost">
                Saiba mais
              </a>
            </div>
          </div>
        </section>

        {/* O que é */}
        <section id="o-que-e" className="gremio-section gremio-section--white">
          <div className="container">
            <p className="section__tag">ENTENDA</p>
            <h2 className="gremio-section__title gremio-section__title--center">
              UMES e Grêmio: qual a diferença?
            </h2>
            <div className="gremio-cards-3">
              {WHAT_IS.map((item) => (
                <div key={item.title} className="gremio-info-card">
                  <span className="gremio-info-card__icon">{item.icon}</span>
                  <h3 className="gremio-info-card__title">{item.title}</h3>
                  <p className="gremio-info-card__text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Por que participar */}
        <section className="gremio-section gremio-section--gray">
          <div className="container">
            <p className="section__tag">MOTIVAÇÃO</p>
            <h2 className="gremio-section__title gremio-section__title--center">
              Por que participar do grêmio?
            </h2>
            <div className="gremio-benefits">
              {WHY_JOIN.map((item) => (
                <div key={item.title} className="gremio-benefit">
                  <span className="gremio-benefit__icon">{item.icon}</span>
                  <div>
                    <h3 className="gremio-benefit__title">{item.title}</h3>
                    <p className="gremio-benefit__desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Como fundar */}
        <section id="como-participar" className="gremio-section gremio-section--white">
          <div className="container">
            <p className="section__tag">PASSO A PASSO</p>
            <h2 className="gremio-section__title gremio-section__title--center">
              Como fundar o grêmio da sua escola
            </h2>
            <p className="gremio-section__subtitle">
              Qualquer estudante pode iniciar o processo. Não é necessária autorização da direção para começar — é um direito garantido em lei.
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

        {/* Base legal */}
        <section className="gremio-section gremio-section--teal">
          <div className="container gremio-legal">
            <h2 className="gremio-section__title gremio-section__title--center gremio-section__title--white">
              Direito garantido por lei
            </h2>
            <p className="gremio-legal__text">
              A criação de grêmios estudantis é assegurada pela <strong>Lei Federal nº 7.398/1985</strong>,
              que reconhece a livre organização dos estudantes em entidades representativas dentro das
              escolas de ensino fundamental e médio. Nenhuma escola pode impedir ou dificultar a
              criação de um grêmio.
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

        {/* CTA contato */}
        <section className="gremio-cta-section">
          <div className="container gremio-cta-inner">
            <h2 className="gremio-cta__title">Pronto para se organizar?</h2>
            <p className="gremio-cta__sub">
              Entre em contato com a UMES Betim. Podemos ajudar sua escola a fundar o grêmio,
              oferecer formação para as lideranças e integrar vocês à rede estudantil municipal.
            </p>
            <div className="gremio-cta__btns">
              <a
                href="https://wa.me/5531000000000"
                target="_blank"
                rel="noreferrer"
                className="btn btn--lg gremio-cta__btn-primary"
              >
                📲 Falar com a UMES no WhatsApp
              </a>
              <Link to="/cadastro" className="btn btn--lg gremio-cta__btn-ghost">
                Solicitar Carteirinha
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
