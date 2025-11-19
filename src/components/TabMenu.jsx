import { useState } from "react";

export default function TabMenu() {
  const [activeTab, setActiveTab] = useState(0);

  // tab labels
  const tabs = ["ACCOUNT OPTIONS", "INVEST", "TRANSACTIONS"];

  return (
    <div className="tab-menu">
      <div className="tab-menu-container">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={activeTab === index ? "tab-active" : "tab-inactive"}
            onClick={() => setActiveTab(index)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Animated underline */}
      <div
        className="tab-underline-animated"
        style={{ transform: `translateX(${activeTab * 140}px)` }}
      ></div>
    </div>
  );
}
