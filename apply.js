
const formatINR = (num) =>
  "₹" + num.toLocaleString("en-IN", { maximumFractionDigits: 0 });


const typeEl = document.getElementById("type");
const amountEl = document.getElementById("amount");
const rateEl = document.getElementById("rate");
const amountLabelEl = document.getElementById("amountLabel");

const finalCorpusEl = document.getElementById("finalCorpus");
const investedAmountEl = document.getElementById("investedAmount");
const wealthGainEl = document.getElementById("wealthGain");


typeEl.addEventListener("change", () => {
  amountLabelEl.textContent =
    typeEl.value === "sip" ? "Monthly investment (₹)" : "Investment amount (₹)";
});


const ctx = document.getElementById("growthChart").getContext("2d");
const growthChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [
      {
        label: "Corpus",
        data: [],
        borderColor: "#22c55e",
        backgroundColor: "rgba(34, 197, 94, 0.15)",
        tension: 0.2,
        fill: true,
      },
      {
        label: "Invested",
        data: [],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.15)",
        tension: 0.2,
        fill: true,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${formatINR(ctx.parsed.y)}`,
        },
      },
    },
    scales: {
      y: {
        ticks: {
          callback: (value) => formatINR(value),
        },
      },
    },
  },
});


function calculate() {
  const type = typeEl.value;
  const P = parseFloat(amountEl.value);
  const years = 10; // you didn’t add years input, so fixed at 10 for now
  const annualRate = parseFloat(rateEl.value) / 100;

  const months = years * 12;
  const rMonthly = annualRate / 12;

  let corpus = 0;
  let invested = 0;

  const labels = [];
  const corpusPoints = [];
  const investedPoints = [];

  for (let m = 1; m <= months; m++) {
    if (type === "sip") {
      corpus = (corpus + P) * (1 + rMonthly);
      invested = P * m;
    } else {
      corpus = P * Math.pow(1 + rMonthly, m);
      invested = P;
    }

    if (m % 12 === 0) {
      labels.push(`Year ${m / 12}`);
      corpusPoints.push(Math.round(corpus));
      investedPoints.push(Math.round(invested));
    }
  }

  finalCorpusEl.textContent = formatINR(Math.round(corpus));
  investedAmountEl.textContent = formatINR(Math.round(invested));
  wealthGainEl.textContent = formatINR(Math.round(corpus - invested));

  growthChart.data.labels = labels;
  growthChart.data.datasets[0].data = corpusPoints;
  growthChart.data.datasets[1].data = investedPoints;
  growthChart.update();
}


document.getElementById("mfForm").addEventListener("submit", (e) => {
  e.preventDefault();
  calculate();
});


calculate();