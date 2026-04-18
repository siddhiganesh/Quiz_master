<template>
  <div class="page-container">
    <div class="registration-container">
      <h2>Welcome to Quiz Master</h2>
      <h3 class="title">Registration</h3>

      <form @submit.prevent="register">
        
        <div class="form-group">
          <label for="email">User name (E-mail):</label>
          <input type="email" id="email" v-model.trim="form.email" required />
        </div>

        
        <div class="form-group">
          <label for="password">Password:</label>
          <input
            type="password"
            id="password"
            v-model="form.password"
            required
          />
        </div>

        
        <div class="form-group">
          <label for="fullname">Full Name:</label>
          <input
            type="text"
            id="fullname"
            v-model.trim="form.fullname"
            required
          />
        </div>

        
        <div class="form-group">
          <label for="qualification">Qualification:</label>
          <select id="qualification" v-model="form.qualification" required>
            <option value="" disabled>Select your qualification</option>
            <option value="middle_school">Middle School</option>
            <option value="high_school">High School</option>
            <option value="diploma">Diploma</option>
            <option value="bachelors">Bachelor's Degree</option>
            <option value="masters">Master's Degree</option>
            <option value="doctorate">Doctorate</option>
          </select>
        </div>

        
        <div class="form-group">
          <label for="dob">Date of Birth:</label>
          <input type="date" id="dob" v-model="form.dob" required />
        </div>

        
        <div class="action-group">
          <button type="submit" class="submit-btn">Submit</button>
          <router-link to="/login" class="login-link"
            >Existing user?</router-link
          >
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: {
        email: "",
        password: "",
        fullname: "",
        qualification: "",
        dob: "",
      },
    };
  },
  methods: {
    async register() {
      try {
        await this.$store.dispatch("auth/register", this.form);
        alert("Registration successful!");
        this.$router.push("/login");
      } catch (error) {
        alert(error.message || "Registration failed");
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

.registration-container {
  width: 450px;
  padding: 20px;
  text-align: center;
  border-radius: 10px;
  border: 2px solid black;
  font-family: "Comic Sans MS", cursive, sans-serif;
  background: white;
  box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.2);
}

h2 {
  font-size: 22px;
  color: #255ca6;
}

.title {
  color: orange;
  font-size: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 10px 0;
}

label {
  font-size: 16px;
  font-weight: bold;
  color: #255ca6;
  margin-bottom: 5px;
}

input,
select {
  width: 100%;
  padding: 8px;
  border: 2px solid #255ca6;
  border-radius: 5px;
  font-size: 14px;
  outline: none;
}

.action-group {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 15px;
}

.submit-btn {
  background-color: lightblue;
  color: black;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  margin-right: 10px;
}

.submit-btn:hover {
  background-color: #5fa8d3;
}

.login-link {
  color: red;
  text-decoration: none;
  font-size: 16px;
}

.login-link:hover {
  text-decoration: underline;
}
</style>
