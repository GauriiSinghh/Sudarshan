import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BarChart = ({ labels }) => {
  const data = {
    labels,
    datasets: [
      {
        label: "Threats",
        data: [5, 4],
        backgroundColor: ["#f7082a", "#11ee36"], // White bars
        borderColor: ["#f7082a", "#11ee36"], // White border
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false, // Hide legend
      },
      title: {
        display: true,
        text: "Threats",
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#ffffff", // White X-axis labels
        },
        grid: {
          color: "rgba(255,255,255,0.2)", // Light grid lines
        },
      },
      y: {
        ticks: {
          color: "#ffffff", // White Y-axis labels
        },
        grid: {
          color: "rgba(255,255,255,0.2)", // Light grid lines
        },
      },
    },
  };

  return (
    <div style={{ width: "500px", height: "600px" }}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChart;
