export default function ActionCard({ title, icon }) {
  return (
    <button className="action-card">
      <div className="action-icon-box">{icon}</div>
      <p className="action-title">{title}</p>
    </button>
  );
}
