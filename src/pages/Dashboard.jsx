import React from "react";
import Card from "../components/Card";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1>📊 Dashboard Overview</h1>
      <div className="cards">
        <Card title="Users" value="1,250" />
        <Card title="Orders" value="320" />
        <Card title="Revenue" value="$15,800" />
        <Card title="Growth" value="12%" />
      </div>
    </div>
  );
};

export default Dashboard;
