<template>
  <div class="quiz-management">
    <h2>Quiz Management</h2>

    <div class="quiz-boxes">
      <quiz-items
        v-for="quiz in filteredQuizzes"
        :key="quiz.id"
        :quiz="quiz"
        :questions="quiz.questions"
      ></quiz-items>
    </div>

    <button class="new-quiz" @click="addNewQuiz">+ New Quiz</button>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import QuizItems from "./QuizItems.vue";

export default {
  name: "QuizManagement",
  components: {
    QuizItems,
  },
  data() {
    return {
      searchQuery: "",
    };
  },
  computed: {
    ...mapGetters("quizzes", ["getQuizzes"]),
    ...mapGetters("search", ["getSearchQuery"]),
    filteredQuizzes() {
      if (!this.getSearchQuery || this.getSearchQuery.trim() === "") {
        return this.getQuizzes; 
      }

      const query = this.getSearchQuery.trim();

      return this.getQuizzes.filter(
        (quiz) =>
          quiz.id.toString().includes(query) || 
          quiz.chapter_id.toString().includes(query) || 
          quiz.subject_id.toString().includes(query) 
      );
    },
  },
  methods: {
    ...mapActions("quizzes", ["fetchQuestionQuizzes"]),
    search() {
      console.log("Searching for:", this.searchQuery);
    },
    addNewQuiz() {
      console.log("Adding new quiz");
      this.$router.push("/admin/new-quiz");
    },
    addQuestion(quizId) {
      console.log("Adding question to quiz ID:", quizId);
      this.$router.push(`/admin/new-question/${quizId}`);
    },
    editQuestion(questionId) {
      console.log("Editing question ID:", questionId);
    },
    deleteQuestion(questionId) {
      console.log("Deleting question ID:", questionId);
    },
  },
  async mounted() {
    await this.fetchQuestionQuizzes();
  },
};
</script>

<style scoped>
.new-quiz {
  background-color: #98fb98;
  padding: 10px 20px;
  font-size: 16px;
  border: none;
  cursor: pointer;
  display: block;
  margin: 20px auto;
  position: fixed;
  bottom: 30px;
  right: 30px;
}

.quiz-management {
  padding: 20px;
  max-width: 1200px;
  margin: auto;
  margin-top: 70px;
}

.quiz-boxes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}

.quiz-boxes .quizzes {
  flex: 0 0 calc(25% - 20px);
  width: 25%;
  max-width: 280px;
}
</style>
