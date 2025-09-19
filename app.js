const size=document.querySelector(".size");
const menu=document.querySelector(".menu");
size.addEventListener("pointerdown",()=>{
      menu.classList.toggle("visible");
});
const magic=document.querySelector("#magic");
const side_bar=document.querySelector(".side_bar");
magic.addEventListener("pointerdown",()=>{
  side_bar.classList.toggle("magic_view");
});
const ctx = document.getElementById("my_chart").getContext("2d");
new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr","May"],
    datasets: [{
      label: "Visitors",
      data: [100, 200, 150, 300,250],
      borderColor: "#3c3cbe",
      backgroundColor: "rgba(60, 60, 190, 0.2)",
      tension: 0.4, // smooth lines
      fill: true,
      pointRadius: 4,
      pointBackgroundColor: "#3c3cbe"
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true,
       position: "top"
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
  }
  }
});
const ctx2 = document.getElementById("progress_circle").getContext("2d");

new Chart(ctx2, {
  type: "doughnut",
  data: {
    labels: ["Remaining","Completed", "Ended"],
    datasets: [{
      data: [60, 30,10],
      backgroundColor: ["#40d663ff", "#dce944ff","#e82135ff"],
      borderWidth: 0
    }]
  },
  options: {
    cutout: "80%",
    responsive: true,
    plugins: {
      tooltip: { enabled: false },
      legend: { display: false },
      datalabels: {
        display: true,
      //  formatter: () => "60%",
        color: "#7f7fdcff",
        font: {
          size: 22,
          weight: "bold"
        }
      }
    }
  },
  plugins: [ChartDataLabels]
});