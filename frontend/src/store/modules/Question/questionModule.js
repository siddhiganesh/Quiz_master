const state = {
  questions: [],
  question: null,
};

const mutations = {
  ADD_QUESTION(state, question) {
    state.questions.push(question);
  },
  REMOVE_QUESTION(state, questionId) {
    state.questions = state.questions.filter(
      (question) => question.id !== questionId
    );
  },
  SET_QUESTION(state, data) {
    state.question = data;
  },
};

const actions = {

  async addQuestion({ commit }, question) {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, },
        body: JSON.stringify(question),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      commit("ADD_QUESTION", data);
    } catch (error) {
      console.error("Error adding quiz:", error);
    }
  },
  async fetchQuestion({ commit }, questionId) {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/question/${questionId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      commit("SET_QUESTION", data);
    } catch (error) {
      console.error("Error fetching question:", error);
    }
  },
  async editQuestion({ commit }, questionData) {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://127.0.0.1:5000/question/${questionData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(questionData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      commit("SET_QUESTION", data);
    } catch (error) {
      console.error("Error editing Question:", error);
    }
  },

  
  async deleteQuestion({ commit, rootState }, questionId) {
    try {
      const token = localStorage.getItem("token");
      await fetch(`http://127.0.0.1:5000/question/${questionId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      commit("REMOVE_QUESTION", questionId);
      const quiz = rootState.quizzes.quizzes.find(quiz =>
        quiz.questions.some(qu => qu.id === questionId)
      );

      if (quiz) {
        // Commit to the subjects module to remove the chapter
        commit("quizzes/REMOVE_QUESTION_FROM_QUIZ", { quizId: quiz.id, questionId }, { root: true });
      }
    } catch (error) {
      console.error("Error deleting question:", error);
    }
  }
};

const getters = {
  getQuestions: (state) => state.questions,
  getQuestion: (state) => state.question,
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
};
