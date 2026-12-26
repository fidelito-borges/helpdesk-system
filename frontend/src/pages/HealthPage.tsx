
import { useEffect, useState } from 'react';

interface HealthResponse {
  status: string;
  groups: string[];
}

function HealthPage() {
  const [status, setStatus] = useState('Loading...');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/actuator/health`
        );

        if (!response.ok) {
          throw new Error('Health check request failed');
        }

        const data: HealthResponse = await response.json();

        setStatus(data.status);
      } catch (error) {
        console.error('Error fetching health:', error);
        setStatus('DOWN');
      }
    };

    checkHealth();
  }, []);

  return (
    <main>
      <h1>System Status</h1>
      <p>Backend API: {status}</p>
    </main>
  );
}

export default HealthPage;
