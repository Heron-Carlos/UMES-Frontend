import './StepIndicator.css';

export default function StepIndicator({ steps, currentStep }) {
  return (
    <div className="step-indicator">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;

        return (
          <div key={step} className="step-indicator__item">
            <div
              className={`step-indicator__circle ${isCompleted ? 'step-indicator__circle--done' : ''} ${isActive ? 'step-indicator__circle--active' : ''}`}
            >
              {isCompleted ? '✓' : index + 1}
            </div>
            <span
              className={`step-indicator__label ${isActive ? 'step-indicator__label--active' : ''}`}
            >
              {step}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`step-indicator__line ${isCompleted ? 'step-indicator__line--done' : ''}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
