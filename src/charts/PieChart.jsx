// PieChart.jsx
import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({ labels, showData }) => {
  const data = {
    labels,
    datasets: [
      {
        label: "Cases",
        data: showData,
        backgroundColor: [
          "#17007A",
          "#F0FA43",
          "rgba(255, 206, 86, 0.7)",
          "rgba(75, 192, 192, 0.7)",
        ],
        borderColor: [
          "#17007A",
          "#F0FA43",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Your Cases",
      },
    },
  };

  return (
    <div style={{ width: "200px", height: "200px" }}>
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
