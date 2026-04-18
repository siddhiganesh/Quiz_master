<template>
  <div class="page-container">
    <div class="login-container">
      <h2>Welcome to Quiz Master</h2>
      <h3 class="login-title">Login</h3>

      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <label for="email">Username (E-mail):</label>
          <input type="email" id="email" v-model="email" required />
        </div>

        <div class="input-group">
          <label for="password">Password:</label>
          <input type="password" id="password" v-model="password" required />
        </div>

        <div class="action-group">
          <button type="submit" class="login-btn">Login</button>
          <router-link to="/register" class="register-link"
            >Create new user?</router-link
          >
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoginPage",
  data() {
    return {
      email: "",
      password: "",
      errorMessage: "",
    };
  },

  methods: {
    async handleLogin() {
      try {
        const credentials = {
          email: this.email,
          password: this.password,
        };
        await this.$store.dispatch("auth/login", credentials);

        const loginData = this.$store.getters["auth/getUser"];
        if (!loginData) {
          throw new Error("User data not found");
        }
        if (loginData.fullname === "admin") {
          this.$router.push({ name: "AdminDashboardPage" });
          return;
        } else {
          this.$router.push({ name: "UserDashboardPage" });
          return;
        }
      } catch (error) {
        this.errorMessage = "Network error. Please try again later.";
        console.error("Login Error:", error);
      }
    },
  },
};
</script>

<style scoped>
.page-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f9f9f9;
}

.login-container {
  width: 400px;
  padding: 20px;
  text-align: center;
  border-radius: 10px;
  border: 2px solid black;
  font-family: "Comic Sans MS", cursive, sans-serif;
  background: white;
  box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.2);
}

h2 {
  color: #2b4a8a;
}

.login-title {
  color: orange;
  font-weight: bold;
}

.input-group {
  margin: 15px 0;
  text-align: left;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

label {
  font-size: 16px;
  color: #2b4a8a;
}

input {
  border: 2px solid #2b4a8a;
  border-radius: 5px;
  padding: 5px;
  width: 60%;
}

.action-group {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 15px;
}

.login-btn {
  background-color: lightblue;
  color: black;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  margin-right: 10px;
}

.login-btn:hover {
  background-color: #5fa8d3;
}

.register-link {
  color: red;
  text-decoration: none;
  font-size: 16px;
}

.register-link:hover {
  text-decoration: underline;
}
</style>
