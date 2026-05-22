import { useState } from 'react';
import { subscribeUser } from '@src/services/userService';
import showToast from '@src/utils/showToast';

export const useNewsLetterBlock = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleSubscribe = async () => {
    setError('');
    try {
      await subscribeUser(email);
      setModalVisible(!modalVisible);
      setEmail('');
      showToast('Subscribed successfully.');
    } catch (err) {
      showToast('You have already subscribed');
    }
  };

  const openModal = () => {
    if (!email) {
      setError('Email is required');
      return;
    }

    const regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!regex.test(email)) {
      setError('Valid email is required');
      return;
    }
    setError('');
    setModalVisible(!modalVisible);
  };

  const toggleModal = () => setModalVisible(!modalVisible);

  return {
    email,
    setEmail,
    error,
    modalVisible,
    handleSubscribe,
    openModal,
    toggleModal,
  };
};
