export default function SavingsCard() {
  return (
    <div>
      <div className="savings-card">
        <div className="savings-tag">Savings</div>

        <p className="balance-label">Balance</p>

        <div className="balance-value">
          UGX 50,000
          <button>👁</button>
        </div>

        <div className="savings-meta">
          <p>Frequency: <strong>Monthly</strong></p>
          <p>AutoSave amount: <strong>UGX 1,000</strong></p>
        </div>

        <div className="savings-actions">
          <button>Deposit</button>
          <button>Share Medical</button>
        </div>
      </div>

      <div className="slider-dots">
        <div className="dot-active"></div>
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
    </div>
  );
}
