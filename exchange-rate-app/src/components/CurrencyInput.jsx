const CURRENCIES = ['USD', 'KRW', 'JPY', 'EUR', 'GBP', 'CNY'];

export function CurrencyInput({ label, amount, currency, onAmountChange, onCurrencyChange, readOnly }) {
  return (
    <div className="currency-input">
      <label>{label}</label>
      <div className="input-row">
        <input
          type={readOnly ? 'text' : 'number'}
          value={amount}
          onChange={(e) => onAmountChange(e.target.value)}
          placeholder="금액 입력"
          min="0"
          readOnly={readOnly}
        />
        <select value={currency} onChange={(e) => onCurrencyChange(e.target.value)}>
          {CURRENCIES.map((cur) => (
            <option key={cur} value={cur}>{cur}</option>
          ))}
        </select>
      </div>
    </div>
  );
}