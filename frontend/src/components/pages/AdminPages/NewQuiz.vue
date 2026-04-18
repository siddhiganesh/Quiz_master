<template>
  <div class="new-quiz">
    <h2>Create New Quiz</h2>

    <form @submit.prevent="saveQuiz">
      <div class="form-group">
        <label>Subject:</label>
        <select v-model="quiz.subject_id" required>
          <option
            v-for="subject in getSubjects"
            :key="subject.id"
            :value="subject.id"
          >
            {{ subject.name }}
          </option>
        </select>
      </div>

    
      <div class="form-group">
        <label>Chapter:</label>
        <select v-model="quiz.chapter_id" required>
          <option
            v-for="chapter in filteredChapters"
            :key="chapter.id"
            :value="chapter.id"
          >
            {{ chapter.name }}
          </option>
        </select>
      </div>

     
      <div class="form-group">
        <label>Date:</label>
        <input type="date" v-model="quiz.date" required />
      </div>

     
      <div class="form-group">
        <label>Duration (minutes):</label>
        <input type="number" v-model="quiz.duration" required min="1" />
      </div>

      <button type="submit" class="save-button">Save Quiz</button>
    </form>
  </div>
</template>


<script>
import { mapActions, mapGetters } from "vuex";

export default {
  name: "NewQuiz",
  data() {
    return {
      quiz: {
        subject_id: "",
        chapter_id: "",
        date: new Date().toISOString().split("T")[0],
        duration: 2, 
      },
    };
  },
  computed: {
    ...mapGetters("subjects", ["getSubjects"]),
    filteredChapters() {
      if (!this.quiz.subject_id) return [];
      const subject = this.getSubjects.find(
        (subject) => subject.id === this.quiz.subject_id
      );
      return subject.chapters;
    },
  },
  methods: {
    ...mapActions("subjects", ["fetchSubjects"]),
    async saveQuiz() {
      try {
        const quizData = { ...this.quiz };
        await this.$store.dispatch("quizzes/addQuiz", quizData);
        this.$router.push("/admin/quiz-management");
      } catch (error) {
        console.error("Error saving quiz:", error);
      }
    },
  },
  async mounted() {
    await this.fetchSubjects();
  },
};
</script>

<style scoped>
.new-quiz {
  max-width: 400px;
  margin: auto;
  margin-top: 150px;
}
.form-group {
  margin-bottom: 15px;
}
select,
input {
  width: 100%;
  padding: 8px;
}
.save-button {
  background-color: green;
  color: white;
  padding: 10px;
  border: none;
  cursor: pointer;
}
</style>
