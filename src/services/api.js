export const getSubscriptions = () => {
  return [
    { name: "Netflix", plan: "Premium", price: "$15" },
    { name: "Spotify", plan: "Family", price: "$10" }
  ];
};

export const getBillingHistory = () => {
  return [
    { date: "Jan", amount: "$15" },
    { date: "Feb", amount: "$15" }
  ];
};