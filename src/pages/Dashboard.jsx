import Header from "../components/Header";
import SavingsCard from "../components/SavingsCard";
import TabMenu from "../components/TabMenu";
import ActionCard from "../components/ActionCard";

import MedicalIcon from "../components/icons/MedicalIcon";
import LoanIcon from "../components/icons/LoanIcon";
import JoinIcon from "../components/icons/JoinIcon";
import ApprovalIcon from "../components/icons/ApprovalIcon";

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <Header />
      <SavingsCard />
      <TabMenu />

      <div className="action-grid">
        <ActionCard title="Pay Medical Bill" icon={<MedicalIcon />} />
        <ActionCard title="Get Loan" icon={<LoanIcon />} />
        <ActionCard title="Join MaMas" icon={<JoinIcon />} />
        <ActionCard title="My Approvals" icon={<ApprovalIcon />} />
      </div>

      <p className="footer-text">
        clinicPesa <span>T&Cs</span> apply.
      </p>
    </div>
  );
}
