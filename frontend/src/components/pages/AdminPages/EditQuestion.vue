<template>
  <div class="new-chapter-container">
    <h2 class="new-chapter-title">Edit Question</h2>
    <form class="new-chapter-form" @submit.prevent="editQues">
      <label for="title">title:</label>
      <input type="text" id="title" v-model="question.title" />

      <label for="question">question:</label>
      <textarea id="question" v-model="question.question"></textarea>
      <label for="option1">option1:</label>
      <input type="text" id="option1" v-model="question.option1" />
      <label for="option2">option2:</label>
      <input type="text" id="option2" v-model="question.option2" />
      <label for="option3">option3:</label>
      <input type="text" id="option3" v-model="question.option3" />
      <label for="option4">option4:</label>
      <input type="text" id="option4" v-model="question.option4" />
      <label for="answer">answer:</label>
      <input type="text" id="answer" v-model="question.answer" />

      <div class="new-chapter-buttons">
        <button class="save-button">Save</button>
        <button class="cancel-button" @click="cancel">Cancel</button>
      </div>
    </form>
  </div>
</template>
  
  
  <script>
import { mapActions, mapGetters } from "vuex";

export default {
  name: "EditQuestion",
  props: ["questionId"],
  data() {
    return {
      question: {
        id: this.questionId,
        title: "",
        question: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        answer: "",
      },
    };
  },
  mounted() {
    this.loadQuestion();
  },
  computed: {
    ...mapGetters("questions", ["getQuestion"]),
    getQuestion() {
      return this.$store.getters["questions/getQuestion"];
    },
  },
  methods: {
    ...mapActions("questions", ["fetchQuestion", "editQuestion"]),

    async loadQuestion() {
      try {
        await this.fetchQuestion(this.questionId);
        const questionData = this.getQuestion; // access the getter
        if (questionData) {
          Object.assign(this.question, questionData);
        }
      } catch (error) {
        console.error("Error loading question:", error);
      }
    },

    async editQues() {
        await this.editQuestion(this.question);
        this.$router.push("/admin/quiz-management");
    },

    cancel() {
      this.$router.push("/admin/quiz-management");
    },
  },
};
</script>
  <style scoped>
.new-chapter-container {
  max-width: 500px;
  margin: 40px auto;
  padding: 20px;
  background: white;
  border: 2px solid black;
  border-radius: 8px;
  box-shadow: 4px 4px 0px black;
  margin-top: 100px;
}

.new-chapter-title {
  text-align: center;
  font-size: 22px;
  font-weight: bold;
  color: #ff9800;
  margin-bottom: 20px;
}

.new-chapter-form label {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 5px;
}

.new-chapter-form input,
.new-chapter-form textarea {
  width: 100%;
  padding: 8px;
  font-size: 14px;
  border: 2px solid #007bff;
  border-radius: 5px;
  outline: none;
  transition: 0.3s;
}

.new-chapter-form input:focus,
.new-chapter-form textarea:focus {
  border-color: #0056b3;
}

.new-chapter-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.save-button,
.cancel-button {
  width: 48%;
  padding: 10px;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.save-button {
  background: #4caf50;
  color: white;
}

.cancel-button {
  background: #f44336;
  color: white;
}

.save-button:hover {
  background: #388e3c;
}

.cancel-button:hover {
  background: #d32f2f;
}
</style>