<template>
  <div class="container">
    <h2>New Question</h2>

    <form @submit.prevent="saveQuestion">
      <div class="form-group">
        <label>Chapter ID:</label>
        <input type="text" v-model="question.chapter_id" readonly />
      </div>
      <div class="form-group">
        <label>Title:</label>
        <input v-model="question.title" required />
      </div>

      <div class="form-group">
        <label>Question Statement:</label>
        <textarea v-model="question.statement" required></textarea>
      </div>

      <div class="single-option-correct">
        <h3>Single Option Correct</h3>
        <div
          class="form-group"
          v-for="(option, index) in question.options"
          :key="index"
        >
          <label>Option {{ index + 1 }}</label>
          <input type="text" v-model="question.options[index]" required />
        </div>

        <div class="form-group">
          <label>Correct Option:</label>
          <input
            type="number"
            v-model="question.correct_option"
            min="1"
            max="4"
            required
          />
        </div>
      </div>

      <div class="buttons">
        <button type="submit" class="save-button">Save and Next</button>
        <button
          type="button"
          class="close-button"
          @click="$router.push('/admin/quiz-management')"
        >
          Close
        </button>
      </div>
    </form>
  </div>
</template>
<script>
import { mapActions, mapGetters } from "vuex";

export default {
  name: "NewQuestion",
  props: ["quizId"],
  data() {
    return {
      question: {
        title: "",
        chapter_id: "",
        statement: "",
        options: ["", "", "", ""], 
        correct_option: 1,
      },
    };
  },
  computed: {
    ...mapGetters("quizzes", ["getQuiz"]),
  },
  methods: {
    ...mapActions("quizzes", ["fetchQuiz"]),
    resetForm() {
      this.question = {
        chapter_id: this.getQuiz.chapter_id,
        statement: "",
        options: ["", "", "", ""],
        correct_option: null,
        title: "",
      };
    },
    async saveQuestion() {
      try {
        const newQuestion = {
          title: this.question.title,
          question: this.question.statement,
          option1: this.question.options[0],
          option2: this.question.options[1],
          option3: this.question.options[2],
          option4: this.question.options[3],
          answer: this.question.correct_option,
          quiz_id: this.quizId,
          chapter_id: this.question.chapter_id,
        };
        await this.$store.dispatch("questions/addQuestion", newQuestion);
        this.$router.push(`/admin/new-question/${this.quizId}`).then(() => {
          this.resetForm();
        });
      } catch (error) {
        console.error("Error saving question:", error);
      }
    },
  },
  async mounted() {
    await this.fetchQuiz(this.quizId);
    this.$nextTick(() => {
      if (this.getQuiz) {
        this.question.chapter_id = this.getQuiz.chapter_id; 
      }
    });
  },
};
</script>

<style scoped>

.container {
  max-width: 500px;
  background: #ffffff;
  padding: 20px;
  margin: 50px auto;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
}


h2,
h3 {
  text-align: center;
  margin-bottom: 15px;
  color: #4a4a4a;
}


.form-group {
  margin-bottom: 15px;
}


input,
textarea {
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
}


.buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.save-button,
.close-button {
  padding: 10px 15px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
}

.save-button {
  background: #4a90e2;
  color: white;
}

.close-button {
  background: #999;
  color: white;
}
</style>