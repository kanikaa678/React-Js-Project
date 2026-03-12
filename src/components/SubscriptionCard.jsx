function SubscriptionCard({ data }) {

  return (
    <div className="card">

      <h3>{data.name}</h3>
      <p>Plan: {data.plan}</p>
      <p>Price: {data.price}</p>

      <button>Upgrade Plan</button>

    </div>
  );
}

export default SubscriptionCard;