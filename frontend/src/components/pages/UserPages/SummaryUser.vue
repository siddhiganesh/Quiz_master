<template>
  <div class="summary-container">
    <h1>Quiz Summary</h1>

    <div class="charts-row">
      <div class="chart-section">
        <h2>Quizzes per Subject</h2>
        <BarChart :chartData="barChartData" />
      </div>

      <div class="chart-section">
        <h2>Quizzes per Month</h2>
        <PieChart :chartData="pieChartData" />
      </div>
    </div>
  </div>
</template>
  
  
  <script>
import BarChart from "../Charts/User/BarChart.vue";
import PieChart from "../Charts/User/PieChart.vue";

// import { mapGetters } from "vuex";

export default {
  name: "SummaryUser",
  components: {
    BarChart,
    PieChart,
  },
  data() {
    return {
      barChartData: {
        labels: ["math", "science", "history", "literature"],
        datasets: [
          {
            label: "Number of Quizzes",
            backgroundColor: "#42A5F5",
            data: [2, 3, 6, 2],
          },
        ],
      },
      pieChartData: {
        labels: ["January", "February", "March", "April"],
        datasets: [
          {
            label: "Number of Quizzes",
            backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
            data: [6, 2, 3, 2],
          },
        ],
      },
    };
  },
  computed: {
    // ...mapGetters("subjects", ["getSubjects"]),
    // ...mapGetters("quizzes", ["getQuizzes"]),
    // ...mapGetters("chapters", ["getChapters"]),

    dummylabels() {
      return this.getSubjects.map(({ name }) => name);
    },
  },
};
</script>
<style scoped>
.summary-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
  margin-top: 200px;
}

h1 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 40px;
}

.charts-row {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
}

.chart-section {
  flex: 1 1 500px;
  max-width: 600px;
}

.chart-section h2 {
  font-size: 1.5rem;
  margin-bottom: 16px;
  text-align: center;
}

.chart-section canvas {
  max-height: 420px !important;
}
</style>
