<template>
  <div class="quizzes">
    <div class="quiz-box">
      <h3>Quiz({{ quiz.id }}) - {{ subjectName }} ({{quiz.subject_id}})/ {{ chapterName }} ({{ quiz.chapter_id }})</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Q_Title</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="question in questions" :key="question.id">
            <td>{{ question.id }}</td>
            <td>{{ question.title }}</td>
            <td>
              <button class="btn-edit" @click="editQuestion(question.id)">Edit</button>
              <button class="btn-delete" @click="deleteQuestion(question.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="button-container">
        <button class="add-question" @click="addQuestion(quiz.id)">+ Question</button>
        <button class="delete-quiz" @click="deleteQuiz(quiz.id)">- Quiz</button>
      </div>
    </div>
  </div>
</template>


<script>
import { mapActions, mapGetters } from "vuex";

export default {
  name: "QuizItems",
  props: ["quiz", "questions"],
  data() {
    return {
      subjectName: "",
      chapterName: "",
    };
  },
  computed: {
    ...mapGetters("subjects", ["getSubject"]),
    ...mapGetters("chapters", ["getChapter"]),
  },
  methods: {
    ...mapActions("subjects", ["fetchSubject"]),
    ...mapActions("chapters", ["fetchChapter"]),
    ...mapActions("quizzes", ["removeQuiz"]),  

    async loadData() {
      await this.fetchSubject(this.quiz.subject_id);
      this.subjectName = this.getSubject.name;

      await this.fetchChapter(this.quiz.chapter_id);
      this.chapterName = this.getChapter.name;
    },

    addQuestion(quizId) {
      this.$router.push(`/admin/new-question/${quizId}`);
    },
    editQuestion(questionId) {
      
      this.$router.push({ name: 'EditQuestionPage' , params: { questionId }});
    },

    async deleteQuiz(quizId) {
      if (confirm("Are you sure you want to delete this quiz?")) {
        await this.removeQuiz(quizId);
      }
    },
    async deleteQuestion(questionId) {
      await this.$store.dispatch("questions/deleteQuestion", questionId);
      alert("Question deleted");
      
    }
  },
  async mounted() {
    await this.loadData();
  },
};
</script>

<style scoped>
.quiz-box {
  background: white;
  border-radius: 10px;
  padding: 15px;
  border: 2px solid #000;
  max-width: 400px;
  min-width: 250px;
  text-align: center;
  box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.2);
  margin-bottom: 20px; 
}


/* Heading */
.quiz-box h3 {
  font-size: 22px;
  font-weight: bold;
  text-transform: capitalize;
  margin-bottom: 10px;
}

/* Table styling */
.quiz-box table {
  table-layout: fixed;
  width: 100%;
}

.quiz-box th,
.quiz-box td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: center;
}

.quiz-box th {
  font-weight: bold;
}

.quiz-box table td {
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: normal;
  max-width: 150px;
}


.quiz-box .btn-edit {
  background: #d9eaff;
  color: #0056b3;
  border: 1px solid #0056b3;
  padding: 5px 10px;
  font-size: 14px;
  border-radius: 5px;
  cursor: pointer;
}

.quiz-box .btn-delete {
  background: #ffdddd;
  color: #b30000;
  border: 1px solid #b30000;
  padding: 5px 10px;
  font-size: 14px;
  border-radius: 5px;
  cursor: pointer;
}

.quiz-box .btn-edit:hover {
  background: #c6e0ff;
  border-color: #003d80;
}

.quiz-box .btn-delete:hover {
  background: #ffcccc;
  border-color: #800000;
}


.quiz-box .button-container {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}

.quiz-box .add-question,
.quiz-box .delete-quiz {
  width: 48%;
  padding: 8px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 6px;
  cursor: pointer;
  border: none;
  transition: 0.3s;
}

.quiz-box .add-question {
  background: #ffcccb;
}

.quiz-box .delete-quiz {
  background: #e74c3c;
  color: white;
}

.quiz-box .add-question:hover {
  background: #ffb3b3;
}

.quiz-box .delete-quiz:hover {
  background: #d32f2f;
}
.quiz-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px; 
  padding: 20px;
}


</style>