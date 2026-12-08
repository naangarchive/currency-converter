import { useState, useEffect } from "react";

export function useExchangeRate(baseCurrency) {

  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
     const fetchRates = async () => {
      setLoading(true);
      setError(null);

      try {
        const apiKey = import.meta.env.VITE_EXCHANGE_API_KEY;
        const res = await fetch (
          `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${baseCurrency}`
        );

        if (!res.ok) throw new Error('환율 데이터를 불러오지 못했습니다.');

        const data = await res.json();
        setRates(data.conversion_rates);        
      } catch (err) {
        setError(err.messeage);
      } finally {
        setLoading(false);
      }
     };

     fetchRates();
  }, [baseCurrency]); // baseCurrency가 바뀔 때마다 새로 요청

  return { rates, loading, error };
}