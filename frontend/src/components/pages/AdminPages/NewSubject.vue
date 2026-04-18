<template>
  <div class="new-subject">
    <div class="header">
      <h2>New Subject</h2>
    </div>

    <form @submit.prevent="submitSubject">
      <div class="form-group">
        <label>Subject Name</label>
        <input
          type="text"
          v-model="subject.name"
          placeholder="Enter subject name"
          required
        />
      </div>

      <div class="form-group">
        <label>Description</label>
        <textarea
          v-model="subject.description"
          placeholder="Write a short description"
          required
        ></textarea>
      </div>

      <div class="button-group">
        <button type="button" class="cancel-btn" @click="cancel">Cancel</button>
        <button type="submit" class="save-btn">Save</button>
      </div>
    </form>
  </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "NewSubject",
  data() {
    return {
      subject: {
        name: "",
        description: "",
      },
    };
  },
  methods: {
    ...mapActions("subjects", ["addSubject"]), 

    async submitSubject() {
      try {
        await this.addSubject(this.subject); 
        this.$router.push({ name: 'AdminDashboardPage'}); 
      } catch (error) {
        console.error("Failed to add subject:", error);
      }
    },

    cancel() {
      this.$router.push("/admin/dashboard"); 
    },
  },
};
</script>

<style scoped>

.new-subject {
  max-width: 500px;
  margin: 80px auto;
  padding: 25px;
  background: white;
  border-radius: 8px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  font-family: "Arial", sans-serif;
}


.header {
  text-align: center;
  margin-bottom: 20px;
}

.header h2 {
  font-size: 24px;
  color: #333;
  font-weight: bold;
}


.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}

.form-group label {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 5px;
  color: #555;
}

.form-group input,
.form-group textarea {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 14px;
  width: 100%;
}

.form-group textarea {
  height: 80px;
  resize: none;
}


.button-group {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.cancel-btn,
.save-btn {
  width: 48%;
  padding: 10px;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.cancel-btn {
  background-color: #ccc;
  color: black;
}

.cancel-btn:hover {
  background-color: #b5b5b5;
}

.save-btn {
  background-color: #007bff;
  color: white;
}

.save-btn:hover {
  background-color: #0056b3;
}
</style>
