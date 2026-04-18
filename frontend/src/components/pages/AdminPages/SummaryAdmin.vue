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
import BarChart from "../Charts/Admin/BarChart.vue";
import PieChart from "../Charts/Admin/PieChart.vue";

import { mapGetters } from "vuex";
export default {


  name: "SummaryAdmin",
  components: {
    BarChart,
    PieChart,
  },
  data() {
    return {}; 
  },
  computed: {
    ...mapGetters("subjects", ["getSubjects"]),
    ...mapGetters("quizzes", ["getQuizzes"]),
    ...mapGetters("chapters", ["getChapters"]),

    dummylabels() {
      return this.getSubjects.map(({ name }) => name);
    },
    

    barChartData() {
      return {
        labels: this.dummylabels,
        datasets: [
          {
            label: "Number of Quizzes",
            backgroundColor: "#42A5F5",
            data: [5, 3, 4, 2], 
          },
        ],
      };
    },

    pieChartData() {
      return {
        labels: ["January", "February", "March", "April"],
        datasets: [
          {
            label: "Number of Quizzes",
            backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
            data: [4, 2, 3, 5],
          },
        ],
      };
    },
  },
};
</script>
<style scoped>
.summary-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
  margin-top:200px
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
