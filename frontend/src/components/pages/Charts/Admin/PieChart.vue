<template>
    <div class="chart-wrapper">
      <Pie :data="chartData" :options="chartOptions" />
    </div>
  </template>
  
  <script>
  import { Pie } from 'vue-chartjs';
  import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    ArcElement
  } from 'chart.js';
  
  ChartJS.register(Title, Tooltip, Legend, ArcElement);
  
  export default {
    name: 'PieChart',
    components: { Pie },
    props: {
      chartData: {
        type: Object,
        required: true
      }
    },
    computed: {
      chartOptions() {
        return {
          responsive: true,
          plugins: {
            legend: {
              display: true
            }
          }
        };
      }
    }
  };
  </script>


  
<style scoped>
.chart-wrapper {
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
}
</style>
