function BillingHistory() {

  const history = [
    { date: "Jan 10", amount: "$15" },
    { date: "Feb 10", amount: "$15" },
    { date: "Mar 10", amount: "$15" }
  ];

  return (
    <div>

      <h2>Billing History</h2>

      <ul>
        {history.map((item, index) => (
          <li key={index}>
            {item.date} - {item.amount}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default BillingHistory;