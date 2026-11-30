import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/#services', { replace: true });
  }, [navigate]);

  return null;
};

export default ServicesPage;
