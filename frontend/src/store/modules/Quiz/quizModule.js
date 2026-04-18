const state = {
    quiz: {},
    quizzes: [],
  };
  
  const mutations = {
    SET_QUIZ(state, data){
        state.quiz = data
    },
    SET_QUIZZES(state, data) {
      state.quizzes = data;
    },
    ADD_QUIZ(state, quiz) {
      state.quizzes.push(quiz);
    },
    REMOVE_QUESTION_FROM_QUIZ(state, { quizId, questionId }) {
      const quiz = state.quizzes.find(qu => qu.id === quizId);
      if (quiz) {
        quiz.questions = quiz.questions.filter(qu => qu.id !== questionId);
      }
    },
    REMOVE_QUIZ(state, quizId) {
      state.quizzes = state.quizzes.filter(quiz => quiz.id !== quizId);
    }
  };
  
  const actions = {
    async fetchQuestionQuizzes({ commit }) {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://127.0.0.1:5000/question-quizzes", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        commit("SET_QUIZZES", data);
      } catch (error) {
        console.error("Error fetching filtered quizzes:", error);
      }
    },
    async fetchFilteredQuizzes({ commit }) {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://127.0.0.1:5000/filtered-quizzes", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        commit("SET_QUIZZES", data);
      } catch (error) {
        console.error("Error fetching filtered quizzes:", error);
      }
    },
  
    async fetchQuizzes({ commit }) {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://127.0.0.1:5000/quizzes", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        commit("SET_QUIZZES", data);
      } catch (error) {
        console.error("Error fetching quizzes:", error);
      }
    },
    async fetchQuiz({ commit }, quizId) {
        try {
          const token = localStorage.getItem("token");
          const response = await fetch(`http://127.0.0.1:5000/quiz/${quizId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          const data = await response.json();
          
          commit("SET_QUIZ", data);
        } catch (error) {
          console.error("Error fetching quiz:", error);
        }
      },
  
    async addQuiz({ commit }, quizData) {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://127.0.0.1:5000/quizzes", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(quizData),
        });
  
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        commit("ADD_QUIZ", data);
      } catch (error) {
        console.error("Error adding quiz:", error);
      }
    },
    async removeQuiz({ commit }, quizId) {
      try {
        const token = localStorage.getItem("token");
        await fetch(`http://127.0.0.1:5000/quiz/${quizId}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        commit("REMOVE_QUIZ", quizId);
      } catch (error) {
        console.error("Error deleting quiz:", error);
      }
    }
  };
  const getters = {
    getQuizzes : (state) => state.quizzes,
    getQuiz: (state) => state.quiz
  };
  
  export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
  };
  