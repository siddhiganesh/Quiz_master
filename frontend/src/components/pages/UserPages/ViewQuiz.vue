<template>
  <div class="quiz-container">
    <h2>View the Quiz</h2>
    <div class="quiz-details">
      <p>
        <strong>ID :</strong> <span>{{ quizDetails.id }}</span>
      </p>
      <p>
        <strong>Subject :</strong> <span>{{ quizDetails.subject }}</span>
      </p>
      <p>
        <strong>Chapter :</strong> <span>{{ quizDetails.chapter }}</span>
      </p>
      <p>
        <strong>Number of Questions :</strong>
        <span>{{ quizDetails.num_questions }}</span>
      </p>
      <p>
        <strong>Scheduled Date :</strong> <span>{{ quizDetails.date }}</span>
      </p>
      <p>
        <strong>Duration (hh:mm) :</strong>
        <span>{{ quizDetails.duration }}</span>
      </p>
    </div>
    <button @click="closeView">Close</button>
  </div>
</template>

<script>
export default {
  props: ["fullname", "quizId"],
  data() {
    return {
      quizDetails: {
        id: this.quizId,
        subject: "",
        chapter: "",
        num_questions: "",
        date: "",
        duration: "",
      },
    };
  },
  methods: {
    closeView() {
      this.$router.push({ name: "UserDashboardPage" });
    },
  },
  mounted() {
    this.$store.dispatch("quizzes/fetchQuiz", this.quizId).then(() => {
      const quiz = this.$store.getters["quizzes/getQuiz"];
      this.quizDetails = {
        id: this.quizId,
        subject: quiz.subject_id, // <-- this will now reflect
        chapter: quiz.chapter_id, // <-- and this too
        // num_questions: "", // optional
        date: quiz.date,
        duration: quiz.duration,
      };
    });
  },
};
</script>

<style scoped>
.quiz-container {
  width: 400px;
  margin: auto;
  padding: 20px;
  border: 2px solid black;
  border-radius: 10px;
  background: #f9f9f9;
  text-align: center;
  margin-top: 200px;
}

.quiz-details p {
  font-size: 16px;
  margin: 5px 0;
}

button {
  background: lightblue;
  padding: 10px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  border-radius: 5px;
}

button:hover {
  background: #a0c4ff;
}
</style>
