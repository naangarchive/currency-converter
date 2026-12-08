import { useState, useMemo } from 'react';
import { CurrencyInput } from './components/CurrencyInput';
import { useExchangeRate } from './hooks/useExchangeRate';
import './App.css'

function App() {  
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('KRW');

  const { rates, loading, error } = useExchangeRate(fromCurrency);

  // useMemo : rates나 amount, toCurrency가 바뀔 때만 다시 계산
  const convertedAmount = useMemo(() => {
    if (!rates[toCurrency] || !amount) return '';
    const result = parseFloat(amount) * rates[toCurrency];
    return result.toLocaleString('ko-KR', { maximumFractionDigits: 2 });
  }, [rates, amount, toCurrency]);

  // 통화 스왑 버튼
  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="app">
      <h1>환율 계산기</h1>

      {error && <p className="error">{error}</p>}

      <div className="calculator">
        <CurrencyInput
          label="변환할 금액"
          amount={amount}
          currency={fromCurrency}
          onAmountChange={setAmount}
          onCurrencyChange={setFromCurrency}
        />

        <button className="swap-btn" onClick={handleSwap}>⇄ 스왑</button>

        <CurrencyInput
          label="변환된 금액"
          amount={convertedAmount}
          currency={toCurrency}
          onAmountChange={() => {}}  // 결과창은 읽기전용
          onCurrencyChange={setToCurrency}
          readOnly={true}
        />
      </div>

      {loading ? (
        <p className="status">환율 불러오는 중...</p>
      ) : (
        <p className="status">
          1 {fromCurrency} = {rates[toCurrency]?.toLocaleString()} {toCurrency}
        </p>
      )}
    </div>
  )
}

export default App;
