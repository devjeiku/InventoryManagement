// src/components/MyBarChart.js
import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";
import Spinner from "./spinner/Spinner";

const MyBarChart = () => {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Number of Products by Category",
        data: [],
        backgroundColor: "rgba(75, 192, 192, 0.4)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const chart_url = "http://localhost:8000/api/chart-data/";
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(chart_url);
        console.log("Response status:", response.status);
        console.log("Response status text:", response.statusText);

        if (!response.ok) {
          throw new Error(
            `Network response was not ok: ${response.statusText}`
          );
        }

        const data = await response.json();
        setChartData(data);
      } catch (error) {
        console.error("Fetching error:", error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p>Error loading data: {error.message}</p>;

  return (
    <div className="chart-container">
      <Bar
        data={chartData}
        height={400}
        width={600}
        options={{ maintainAspectRatio: false }}
      />
    </div>
  );
};

export default MyBarChart;
