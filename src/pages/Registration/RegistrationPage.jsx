import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import StepIndicator from '../../components/layout/StepIndicator';
import { useRegistration } from '../../hooks/useRegistration';
import PersonalDataStep from './steps/PersonalDataStep';
import SchoolDataStep from './steps/SchoolDataStep';
import PhotoUploadStep from './steps/PhotoUploadStep';
import PaymentStep from './steps/PaymentStep';
import ConfirmationStep from './steps/ConfirmationStep';
import './RegistrationPage.css';

const STEPS = [
  'Dados Pessoais',
  'Dados Escolares',
  'Foto e Doc.',
  'Pagamento',
  'Confirmação',
];

export default function RegistrationPage() {
  const registration = useRegistration();

  const stepComponents = [
    <PersonalDataStep key="personal" registration={registration} />,
    <SchoolDataStep key="school" registration={registration} />,
    <PhotoUploadStep key="photo" registration={registration} />,
    <PaymentStep key="payment" registration={registration} />,
    <ConfirmationStep key="confirmation" registration={registration} />,
  ];

  return (
    <div className="page">
      <Header />
      <main className="page__content">
        <div className="container--narrow">
          <div className="registration-page__hero">
            <h1 className="registration-page__title">Solicitar Carteirinha</h1>
            <p className="registration-page__subtitle">
              Preencha seus dados para solicitar a carteirinha estudantil UMES Betim
            </p>
          </div>
          <StepIndicator steps={STEPS} currentStep={registration.currentStep} />
          <div className="card">
            {stepComponents[registration.currentStep]}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
