<template>
  <div class="scores-container">
    <div class="quiz-scores">
      <h2>Quiz Scores</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>No. of Questions</th>
            <th>Date</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="score in quizScores" :key="score.id">
            <td>{{ score.id }}</td>
            <td>{{ score.no_of_questions }}</td>
            <td>{{ score.date_taken }}</td>
            <td>{{ score.score }}/{{ score.no_of_questions }}</td>
          </tr>
        </tbody>
      </table>
      <button @click="exportcsv" >Export to CSV</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "TheScores",
  // props: ["userId"],
  data() {
    return {};
  },
  methods: {
    async loadResults() {
      const userId = this.$store.getters["auth/getUser"].id;
      await this.$store.dispatch("result/fetchResults", userId);
    },
    exportcsv() {
      fetch("http://localhost:5000/api/export")
        .then((response) => response.json())
        .then((data) => {
          const fileUrl = `http://localhost:5000/api/csv_result/${data.id}`;

          fetch(fileUrl)
            .then((res) => res.blob())
            .then((blob) => {
              const blobUrl = window.URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = blobUrl;
              a.download = "quiz_scores.csv"; // Set your desired filename
              document.body.appendChild(a);
              a.click();
              a.remove();
              window.URL.revokeObjectURL(blobUrl);
            });
        });
    },
  },
  mounted() {
    this.loadResults();
  },
  computed: {
    quizScores() {
      return this.$store.getters["result/getQuizResults"];
    },
  },
};
</script>

<style scoped>
.scores-container {
  padding: 20px;
}
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: lightblue;
  padding: 10px;
  border-radius: 5px;
}
.links a {
  margin: 0 10px;
  text-decoration: none;
  color: green;
  font-weight: bold;
}
.search-bar input {
  padding: 5px;
  border: 1px solid #ccc;
}
.quiz-scores {
  margin-top: 20px;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  border: 1px solid #000;
  padding: 8px;
  text-align: center;
}
</style>
