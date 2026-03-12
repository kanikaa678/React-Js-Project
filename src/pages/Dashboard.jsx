import SubscriptionCard from "../components/SubscriptionCard";
import BillingHistory from "../components/BillingHistory";
import ChartSection from "../components/ChartSection";

function Dashboard() {

  const subscriptions = [
    { name: "Netflix", plan: "Premium", price: "$15" },
    { name: "Spotify", plan: "Family", price: "$10" },
    { name: "Adobe", plan: "Creative Cloud", price: "$30" }
  ];

  return (
    <div>

      <h2>Subscriptions</h2>

      {subscriptions.map((sub, index) => (
        <SubscriptionCard key={index} data={sub} />
      ))}

      <BillingHistory />

      <ChartSection />

    </div>
  );
}

export default Dashboard;