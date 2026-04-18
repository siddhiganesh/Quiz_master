<template>
  <div>
    <h2>User Dashboard</h2>

    
    <div class="quiz-container">
      <h3>Upcoming Quizzes</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>chapter id</th>
            <th>Date</th>
            <th>Duration (hh:mm)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="quiz in getQuizzes" :key="quiz.id">
            <td>{{ quiz.id }}</td>
            <td>{{ quiz.chapter_id }}</td>
            <td>{{ quiz.date }}</td>
            <td>{{ quiz.duration }}</td>
            <td>
              <button class="view-btn" @click="viewDetails(quiz.id)">View</button>
              <button class="start-btn" @click="startQuiz(quiz)">Start</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>

import { mapGetters, mapActions } from "vuex";

export default {
  props: ["fullname"],
  data() {
    return {
      quizzes: [],
    };
  },
  computed: {
    ...mapGetters("quizzes", ["getQuizzes"]),
  },
  mounted() {
    this.fetchFilteredQuizzes();
  },
  methods: {
    ...mapActions("quizzes", ["fetchFilteredQuizzes"]),
    viewDetails(quizId) {
      this.$router.push({ name: 'ViewQuizPage' , params: { quizId }});
    },
    startQuiz(quiz) {
      this.$router.push({ 
        name: 'StartQuizPage',
        params: { quizId: quiz.id },
        query: { quizData: JSON.stringify(quiz) } 
      });
    }
  }
};
</script>

<style>

.navbar {
  background: lightblue;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.search-box {
  margin-left: auto;
  margin-right: 20px;
  padding: 5px;
}
.welcome {
  color: blue;
  font-weight: bold;
}


.quiz-container {
  margin-top: 60px;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}
th, td {
  border: 1px solid black;
  padding: 8px;
  text-align: center;
}
.view-btn {
  background: lightblue;
  border: none;
  padding: 5px 10px;
  margin-right: 5px;
  cursor: pointer;
}
.start-btn {
  background: lightgreen;
  border: none;
  padding: 5px 10px;
  cursor: pointer;
}
</style>
