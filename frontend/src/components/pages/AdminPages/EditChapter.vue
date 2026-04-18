<template>
  <div class="new-chapter-container">
    <h2 class="new-chapter-title">Edit Chapter</h2>
    <form class="new-chapter-form" @submit.prevent="editChapt">
      <label for="name">Name:</label>
      <input type="text" id="name" v-model="chapter.name" />

      <label for="description">Description:</label>
      <textarea id="description" v-model="chapter.description"></textarea>

      <div class="new-chapter-buttons">
        <button class="save-button">Save</button>
        <button class="cancel-button" @click="cancel">Cancel</button>
      </div>
    </form>
  </div>
</template>
  
  
  <script>
import { mapActions, mapGetters } from "vuex";

export default {
  name: "EditChapter",
  props: ["chapterId"],
  data() {
    return {
      chapter: {
        id: this.chapterId,
        name: "",
        description: "",
        subject_id: "",
        numQuestions: "",
      },
    };
  },
  mounted() {
    this.loadChapter();
  },
  computed: {
    ...mapGetters("chapters", ["getChapter"]),
    getChapter() {
      return this.$store.getters["chapters/getChapter"];
    },
  },
  methods: {
    ...mapActions("chapters", ["fetchChapter", "editChapter"]),

    async loadChapter() {
      try {
        await this.fetchChapter(this.chapterId);
        const chapterData = this.getChapter; // access the getter
        if (chapterData) {
          Object.assign(this.chapter, chapterData);
        }
      } catch (error) {
        console.error("Error loading chapter:", error);
      }
    },

    async editChapt() {
      await this.editChapter(this.chapter);
      this.$router.push("/admin/dashboard");
    },

    cancel() {
      this.$router.push("/admin/dashboard");
    },
  },
};
</script>
  <style scoped>
.new-chapter-container {
  max-width: 500px;
  margin: 40px auto;
  padding: 20px;
  background: white;
  border: 2px solid black;
  border-radius: 8px;
  box-shadow: 4px 4px 0px black;
  margin-top: 100px;
}

.new-chapter-title {
  text-align: center;
  font-size: 22px;
  font-weight: bold;
  color: #ff9800;
  margin-bottom: 20px;
}

.new-chapter-form label {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 5px;
}

.new-chapter-form input,
.new-chapter-form textarea {
  width: 100%;
  padding: 8px;
  font-size: 14px;
  border: 2px solid #007bff;
  border-radius: 5px;
  outline: none;
  transition: 0.3s;
}

.new-chapter-form input:focus,
.new-chapter-form textarea:focus {
  border-color: #0056b3;
}

.new-chapter-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.save-button,
.cancel-button {
  width: 48%;
  padding: 10px;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.save-button {
  background: #4caf50;
  color: white;
}

.cancel-button {
  background: #f44336;
  color: white;
}

.save-button:hover {
  background: #388e3c;
}

.cancel-button:hover {
  background: #d32f2f;
}
</style>