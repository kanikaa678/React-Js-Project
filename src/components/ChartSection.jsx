import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale);

function ChartSection() {

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Subscription Spending",
        data: [40, 60, 80, 50],
        backgroundColor: "skyblue"
      }
    ]
  };

  return (
    <div>

      <h2>Monthly Spending</h2>

      <Bar data={data} />

    </div>
  );
}

export default ChartSection;