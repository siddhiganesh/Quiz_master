const state = {
  chapter: {},
  chapters: []
};

const mutations = {
  SET_CHAPTER(state, data) {
    state.chapter = data;
  },
  SET_CHAPTERS(state, data) {
    state.chapters = data;
  },
  ADD_CHAPTER(state, chapter) {
    // if (!Array.isArray(state.chapters)) {
    //   state.chapters = []; // Ensure it's an array
    // }
    state.chapters.push(chapter);
  },
  DELETE_CHAPTER(state, chapterId) {
    state.chapters = state.chapters.filter(chapter => chapter.id !== chapterId);

  },

};

const actions = {
  async fetchChapters({ commit }) {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://127.0.0.1:5000/chapters", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      commit("SET_CHAPTERS", data);
    } catch (error) {
      console.error("Error fetching chapters:", error);
    }
  },
  async fetchChapter({ commit }, chapterId) {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://127.0.0.1:5000/chapter/${chapterId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      commit("SET_CHAPTER", data);
    } catch (error) {
      console.error("Error fetching chapter:", error);
    }
  },
  async editChapter({ commit }, chapterData) {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://127.0.0.1:5000/chapter/${chapterData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(chapterData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      commit("SET_CHAPTER", data);
    } catch (error) {
      console.error("Error editing chapter:", error);
    }
  },

  
    
    async addChapter({ commit }, chapterData) {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`http://127.0.0.1:5000/chapters`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(chapterData),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        commit("ADD_CHAPTER", data);
      } catch (error) {
        console.error("Error adding chapter:", error);
      }
    },
    async deleteChapter({ commit, rootState }, chapterId) {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`http://127.0.0.1:5000/chapter/${chapterId}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        commit("DELETE_CHAPTER", chapterId);
        const subject = rootState.subjects.subjects.find(sub =>
          sub.chapters.some(ch => ch.id === chapterId)
        );

        if (subject) {
          // Commit to the subjects module to remove the chapter
          commit("subjects/REMOVE_CHAPTER_FROM_SUBJECT", { subjectId: subject.id, chapterId }, { root: true });
        }

      } catch (error) {
        console.error("Error deleting chapter:", error);
      }
    }
  };

  const getters = {
    getChapters: (state) => state.chapters,
    getChapter: (state) => state.chapter
  };

  export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters,
  };
