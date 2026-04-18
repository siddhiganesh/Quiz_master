<template>
  <div class="quiz-container">
    <h2>Start the Quiz</h2>

    <div class="quiz-header">
      <div class="question-no">
        <strong>QNo.</strong>
        <span>{{ currentQuestionIndex + 1 }}/{{ quiz.questions.length }}</span>
      </div>
      <div class="timer">
        {{ formattedTime }}
      </div>
    </div>

   
    <div class="question-box">
      <p>{{ quiz.questions[currentQuestionIndex].question }}</p>
    </div>

   
    <div class="options">
      <label
        v-for="(option, index) in options"
        :key="index"
        class="option-label"
      >
        <input type="radio" :value="index + 1" v-model="selectedAnswer" />
        {{ option }}
      </label>
    </div>

    
    <div class="button-group">
      <button @click="saveAndNext" :disabled="!selectedAnswer">
        Save and Next
      </button>

      <button @click="submitQuiz">Submit</button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    fullname: String, 
    quiz: Object, 
  },
  data() {
    return {
      currentQuestionIndex: 0,
      selectedAnswer: null, 
      remainingTime: this.quiz.duration * 60,
      score: 0,
    };
  },
  computed: {
    formattedTime() {
      const minutes = Math.floor(this.remainingTime / 60);
      const seconds = this.remainingTime % 60;
      return `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    },
    isLastQuestion() {
      return this.currentQuestionIndex === this.quiz.questions.length - 1;
    },
    options() {
      const question = this.quiz.questions[this.currentQuestionIndex]; // Access using `this`
      return [
        question.option1,
        question.option2,
        question.option3,
        question.option4,
      ];
    },
  },
  methods: {
    startTimer() {
      this.timer = setInterval(() => {
        if (this.remainingTime > 0) {
          this.remainingTime--;
        } else {
          clearInterval(this.timer);
          alert("Time's up!");
          this.submitQuiz(); // Auto-submit on time expiry
        }
      }, 1000);
    },
    saveAndNext() {
      if (
        this.selectedAnswer ===
        this.quiz.questions[this.currentQuestionIndex].answer
      ) {
        this.score++; 
      }

      if (this.currentQuestionIndex < this.quiz.questions.length - 1) {
        this.currentQuestionIndex++;
        this.selectedAnswer = null; 
      } else {
        alert("Quiz finished! Click Submit to save.");
      }
    },
    async submitQuiz() {
      clearInterval(this.timer);
      const quizResult = {
        quiz_id: this.quiz.id, 
        score: this.score,
        no_of_questions: this.quiz.questions.length,
        date_taken: new Date().toISOString().split("T")[0],
        user_id: this.$store.getters["auth/getUser"].id 
      };
      try {
        
        const response = await this.$store.dispatch(
          "result/submitQuizResult",
          quizResult
        );

        if (response.success) {
          alert("Quiz submitted successfully!");
          this.$router.push({ name: "UserDashboardPage" });
        } else {
          alert("Failed to submit quiz. Please try again.");
        }
      } catch (error) {
        console.error("Error submitting quiz:", error);
        alert("An unexpected error occurred. Please try again.");
      }
    },
  },
  mounted() {
    this.startTimer();
  },
  beforeUnmount() {
    clearInterval(this.timer);
  },
};
</script>

<style scoped>
.quiz-container {
  width: 500px;
  margin: auto;
  padding: 20px;
  border: 2px solid black;
  border-radius: 10px;
  background: #f9f9f9;
  text-align: center;
  margin-top: 200px;
}

.quiz-header {
  display: flex;
  justify-content: space-between;
  font-size: 18px;
}

.question-box {
  border: 2px solid blue;
  padding: 10px;
  margin: 15px 0;
}

.options {
  display: flex;
  flex-direction: column;
  align-items: start;
}

.option-label {
  font-size: 16px;
  margin: 5px 0;
}

.button-group {
  margin-top: 15px;
}

button {
  background: lightblue;
  padding: 10px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  margin-right: 10px;
  border-radius: 5px;
}

button:disabled {
  background: gray;
}

.timer {
  background: lightblue;
  padding: 5px 15px;
  border-radius: 10px;
  font-size: 16px;
}
</style>
