export default {
    namespaced: true,
    state: {
      searchQuery: ""
    },
    mutations: {
      SET_SEARCH_QUERY(state, query) {
        state.searchQuery = query;
      }
    },
    getters: {
      getSearchQuery: (state) => state.searchQuery
    }
  };
  