'use client';
import { HomeTemplate } from '@/src/components/templates/HomeTemplate';
import { requestService } from '@/src/services/api';
import { AccessRequest } from '@/src/types';
import { useEffect, useState } from 'react';

export default function Home() {
  const [requests, setRequests] = useState<AccessRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Agora o requestService.getAll() chama o Python (/api/v1/requests)
        // e retorna um array AccessRequest[] formatado
        const data = await requestService.getAll();
        setRequests(data); 
      } catch (err) {
        setError('Falha ao conectar com a API Python.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <HomeTemplate 
      requests={requests} 
      loading={loading} 
      error={error} 
    />
  );
}