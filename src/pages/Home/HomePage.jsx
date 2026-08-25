import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import './HomePage.css';

const STEPS = [
  {
    number: '1',
    title: 'Preencha seus dados',
    description: 'Informe seus dados pessoais, escolares e envie sua foto. Leva poucos minutos.',
  },
  {
    number: '2',
    title: 'Pague via PIX',
    description: 'Escaneie o QR Code PIX e envie o comprovante de pagamento para avançar.',
  },
  {
    number: '3',
    title: 'Aguarde a aprovação',
    description: 'Nossa equipe analisa o comprovante e confirma o pagamento rapidamente.',
  },
  {
    number: '4',
    title: 'Receba sua carteirinha',
    description: 'Após a entrega, escaneie o QR Code para ativar sua carteirinha estudantil.',
  },
];

const BENEFITS = [
  {
    icon: '🎓',
    title: 'Reconhecida legalmente',
    description: 'Emitida pela UMES Betim, entidade estudantil oficial reconhecida na cidade.',
  },
  {
    icon: '🎟️',
    title: 'Meia-entrada garantida',
    description: 'Válida para shows, cinemas, teatros e eventos culturais e esportivos.',
  },
  {
    icon: '📱',
    title: 'Ativação digital',
    description: 'QR Code exclusivo para ativar e validar sua carteirinha após a entrega.',
  },
  {
    icon: '⚡',
    title: 'Processo 100% online',
    description: 'Solicite de casa, sem filas, direto pelo computador ou celular.',
  },
];

const FAQS = [
  {
    question: 'Quem pode solicitar a carteirinha?',
    answer:
      'Estudantes regularmente matriculados em instituições de ensino de Betim — do Ensino Fundamental ao Ensino Superior, incluindo cursos técnicos.',
  },
  {
    question: 'Quanto custa a carteirinha?',
    answer:
      'O valor é de R$ 30,00, pago via PIX diretamente pelo site durante o cadastro. O comprovante deve ser enviado para análise.',
  },
  {
    question: 'Quais documentos preciso enviar?',
    answer:
      'Você precisará de uma foto de rosto recente, comprovante de matrícula ou declaração escolar atualizada e o comprovante de pagamento PIX.',
  },
  {
    question: 'Como consultar o status do meu pedido?',
    answer:
      'Acesse "Consultar Status" no menu superior e informe seu CPF para acompanhar em qual etapa está seu pedido.',
  },
  {
    question: 'Como funciona a ativação da carteirinha?',
    answer:
      'Após receber sua carteirinha física, você escaneia o QR Code impresso nela. Isso confirma a entrega e ativa oficialmente o documento.',
  },
  {
    question: 'Quanto tempo leva para ficar pronta?',
    answer:
      'Após a aprovação do pagamento, a carteirinha é produzida e entregue em até 15 dias úteis. Você acompanha cada etapa pelo site.',
  },
];

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq__item${open ? ' faq__item--open' : ''}`}>
      <button className="faq__question" onClick={() => setOpen(!open)}>
        <span>{question}</span>
        <span className="faq__icon">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="faq__answer">{answer}</div>}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="home">
      <Header />

      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="hero__tag">UMES BETIM · CARTEIRINHA ESTUDANTIL</span>
            <h1 className="hero__title">
              Solicite sua <span className="hero__highlight">Carteirinha Estudantil</span> oficial de Betim
            </h1>
            <p className="hero__description">
              A carteirinha emitida pela UMES Betim garante meia-entrada em eventos culturais e
              esportivos. Processo 100% online, pagamento via PIX e entrega em casa.
            </p>
            <div className="hero__checks">
              <span>✓ 100% online</span>
              <span>✓ Pagamento via PIX</span>
              <span>✓ Entrega em casa</span>
            </div>
            <Link to="/cadastro" className="btn btn--primary btn--lg hero__cta">
              Solicitar carteirinha →
            </Link>
          </div>

          <div className="hero__card-preview">
            <div className="card-preview">
              <div className="card-preview__header">
                <span className="card-preview__label">CARTEIRINHA ESTUDANTIL</span>
                <span className="card-preview__year">2025/2026</span>
              </div>
              <div className="card-preview__photo">
                <span>📷</span>
              </div>
              <div className="card-preview__info">
                <div className="card-preview__name">Nome do Estudante</div>
                <div className="card-preview__detail">CPF: 000.000.000-00</div>
                <div className="card-preview__detail">Instituição de Ensino</div>
              </div>
              <div className="card-preview__footer">
                <div className="card-preview__qr">
                  <div className="card-preview__qr-box">QR</div>
                </div>
                <img src="/logo-umes.png" alt="UMES Betim" className="card-preview__logo" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats__grid">
          <div className="stats__item">
            <strong>R$ 30</strong>
            <span>Valor único</span>
          </div>
          <div className="stats__item">
            <strong>100% Online</strong>
            <span>Sem filas</span>
          </div>
          <div className="stats__item">
            <strong>PIX</strong>
            <span>Pagamento rápido</span>
          </div>
          <div className="stats__item">
            <strong>Betim</strong>
            <span>Válida na cidade</span>
          </div>
          <div className="stats__item">
            <strong>UMES</strong>
            <span>Emissão oficial</span>
          </div>
        </div>
      </section>

      <section className="steps">
        <div className="container">
          <p className="section__tag">SIMPLES E RÁPIDO</p>
          <h2 className="section__title">Como pedir a sua — em 4 passos</h2>
          <div className="steps__grid">
            {STEPS.map((step) => (
              <div key={step.number} className="step__card">
                <div className="step__number">{step.number}</div>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="benefits">
        <div className="container">
          <p className="section__tag">POR QUE A UMES BETIM</p>
          <h2 className="section__title">Sua carteirinha estudantil oficial</h2>
          <div className="benefits__grid">
            {BENEFITS.map((benefit) => (
              <div key={benefit.title} className="benefit__card">
                <div className="benefit__icon">{benefit.icon}</div>
                <h3 className="benefit__title">{benefit.title}</h3>
                <p className="benefit__description">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="faq">
        <div className="container faq__inner">
          <p className="section__tag">DÚVIDAS FREQUENTES</p>
          <h2 className="section__title">Perguntas sobre a carteirinha</h2>
          <div className="faq__list">
            {FAQS.map((faq) => (
              <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container home-cta__inner">
          <h2 className="home-cta__title">Garanta sua meia-entrada agora</h2>
          <p className="home-cta__description">
            Solicite 100% online. Pague via PIX e acompanhe cada etapa pelo site.
          </p>
          <Link to="/cadastro" className="btn btn--white btn--lg">
            Solicitar carteirinha →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
