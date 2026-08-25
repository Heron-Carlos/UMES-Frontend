import { useState } from 'react';
import {
  createRegistration,
  uploadPhoto,
  uploadDocument,
  uploadPaymentProof,
} from '../services/registration.service';

const INITIAL_DATA = {
  name: '',
  social_name: '',
  email: '',
  cpf: '',
  phone: '',
  birth_date: '',
  gender: '',
  education_level: '',
  school_name: '',
  grade: '',
  shift: '',
};

export const useRegistration = () => {
  const [formData, setFormData] = useState(INITIAL_DATA);
  const [registrationId, setRegistrationId] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateFormData = (fields) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const submitPersonalAndSchoolData = async (schoolData) => {
    setIsLoading(true);
    setError(null);
    try {
      const fullData = { ...formData, ...schoolData };
      const registration = await createRegistration({
        ...fullData,
        cpf: fullData.cpf.replace(/\D/g, ''),
        phone: fullData.phone.replace(/\D/g, ''),
      });
      setRegistrationId(registration.id);
      updateFormData(schoolData);
      return registration;
    } catch (err) {
      const message = err.response?.data?.message || 'Erro ao salvar cadastro.';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const submitPhoto = async (photoFile) => {
    setIsLoading(true);
    setError(null);
    try {
      await uploadPhoto(registrationId, photoFile);
    } catch (err) {
      const message = err.response?.data?.message || 'Erro ao enviar foto.';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const submitDocument = async (documentFile) => {
    setIsLoading(true);
    setError(null);
    try {
      await uploadDocument(registrationId, documentFile);
    } catch (err) {
      const message = err.response?.data?.message || 'Erro ao enviar documento.';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const submitPaymentProof = async (proofFile) => {
    setIsLoading(true);
    setError(null);
    try {
      await uploadPaymentProof(registrationId, proofFile);
    } catch (err) {
      const message = err.response?.data?.message || 'Erro ao enviar comprovante.';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = () => setCurrentStep((s) => s + 1);
  const prevStep = () => setCurrentStep((s) => s - 1);

  return {
    formData,
    registrationId,
    currentStep,
    isLoading,
    error,
    updateFormData,
    submitPersonalAndSchoolData,
    submitPhoto,
    submitDocument,
    submitPaymentProof,
    nextStep,
    prevStep,
    setError,
  };
};
