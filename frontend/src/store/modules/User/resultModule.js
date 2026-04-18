export default {
    namespaced: true,
    state: {
        quizResults: [],
    },
    mutations: {
        ADD_QUIZ_RESULT(state, result) {
            state.quizResults.push(result);
        },
        SET_RESULTS(state, results) {
            state.quizResults = results;
        },
    },
    actions: {
        async submitQuizResult({ commit }, quizResult) {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:5000/score", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(quizResult),
                });

                const data = await response.json();

                if (response.ok) {
                    commit("ADD_QUIZ_RESULT", quizResult);
                    return { success: true };
                } else {
                    throw new Error(data.message || "Failed to submit quiz.");
                }
            } catch (error) {
                console.error("Error submitting quiz:", error);
                return { success: false, error: error.message };
            }
        },
        async fetchResults({ commit }, userId) {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:5000/scores/${userId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                commit("SET_RESULTS", data);
            }
            catch (error) {
                console.error("Error fetching results:", error);
            }
        },
        
    },
    getters: {
        getQuizResults: (state) => state.quizResults,
    },
};
