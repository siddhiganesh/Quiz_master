const state = {
  subject: {},
  subjects: []
};

const mutations = {
  SET_SUBJECT(state, data){
    state.subject = data
},
  SET_SUBJECTS(state, data) {
    state.subjects = data;
  }, 
  ADD_SUBJECT(state, subject) {
    // if (!Array.isArray(state.subjects)) {
    //   state.subjects = []; // Ensure it's an array
    // }
    state.subjects.push(subject);
  },
  REMOVE_CHAPTER_FROM_SUBJECT(state, { subjectId, chapterId }) {
    const subject = state.subjects.find(sub => sub.id === subjectId);
    if (subject) {
      subject.chapters = subject.chapters.filter(ch => ch.id !== chapterId);
    }
  },
  REMOVE_SUBJECT(state, subjectId) {
    state.subjects = state.subjects.filter(subject => subject.id !== subjectId);
  }
};


const actions = {
  async fetchSubjects({ commit }) {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://127.0.0.1:5000/subjects", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      commit("SET_SUBJECTS", data);
    } catch (error) {
      console.error("Error fetching subjects:", error);
    }
  },
  async fetchSubject({ commit }, subjectId) {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://127.0.0.1:5000/subject/${subjectId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      commit("SET_SUBJECT", data);
    } catch (error) {
      console.error("Error fetching subject:", error);
    }
  },


  async addSubject({ commit }, subjectData) {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://127.0.0.1:5000/subjects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(subjectData),
      });
      const newSubject = await response.json();
      commit("ADD_SUBJECT", newSubject);
    } catch (error) {
      console.error("Error adding subject:", error);
    }
  },
  async deleteSubject({ commit }, subjectId) {
    try {
      const token = localStorage.getItem("token");
      await fetch(`http://127.0.0.1:5000/subject/${subjectId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      commit("REMOVE_SUBJECT", subjectId);
    } catch (error) {
      console.error("Error deleting subject:", error);
    }
  },
  
  
};

const getters = {
  getSubjects: (state) => state.subjects,
  getSubject: (state) => state.subject,  
};

export default {
  namespaced: true, 
  state,
  mutations,
  actions,
  getters,
};
