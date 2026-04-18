const state = {
    token: {},
    user: {}
};
const getters = {
    isAuthenticated: state => !!state.token,
    getUser: state => state.user, 
    getFullName: state => state.user.fullname,
    // getUserId: state => state.user.id
};

const mutations = {
    SET_AUTH(state, { token, user }) {
        state.token = token;
        state.user = user;
    }
};

const actions = {
    async register(_, userData) {
        try {
          const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData),
          });
          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Registration failed");
          }
          return await response.json(); // Return response to handle it in the component
        } catch (error) {
          console.error("Registration Error:", error);
          throw error;
        }
      },

    async login({ commit }, credentials) {
        try {
            const response = await fetch("http://127.0.0.1:5000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(credentials)
            });
            if (!response.ok) throw new Error("Login failed");
            
            const data = await response.json();
            
            localStorage.setItem("role", data.roles[0]);
            localStorage.setItem("token", data.access_token);
            localStorage.setItem("user", JSON.stringify(data.user)); // Store user info

            commit("SET_AUTH", { token: data.access_token, user: data.user });
        } catch (error) {
            alert(`${error.message} - Incorrect username or password`); 
        }
    },
    async logout({ commit}) {  
        try {
          const token = localStorage.getItem("token");
          const response = await fetch("http://127.0.0.1:5000/logout", {
            method: "POST",  
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          });
    
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
    
         
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          commit("SET_AUTH", { token: null, user: null });
    
        } catch (error) {
          console.error("Error logging out:", error);
        }
      },
};


export default {
    namespaced: true,
    state,
    getters,
    actions,
    mutations
};
  