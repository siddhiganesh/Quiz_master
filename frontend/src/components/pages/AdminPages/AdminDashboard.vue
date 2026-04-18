<template>
  <div class="admin-dashboard">
    <div class="subjects-container">
      <subject-items
        v-for="subject in filteredSubjects"
        :key="subject.id"
        :subject="subject"
        :chapters="subject.chapters"
      ></subject-items>
    </div>
    <button class="add-subject-btn" @click="goToAddSubject">+</button>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import SubjectItems from "./SubjectItems.vue";

export default {
  components: {
    SubjectItems,
  },
  name: "AdminDashboard",
  computed: {
    ...mapGetters("subjects", ["getSubjects"]),
    ...mapGetters("search", ["getSearchQuery"]),
    filteredSubjects() {
      if (!this.getSearchQuery) {
        return this.getSubjects; 
      } else {
        return this.getSubjects.filter((subject) =>
          subject.name.toLowerCase().includes(this.getSearchQuery.toLowerCase())
        );
      }
    },
  },
  methods: {
    ...mapActions("subjects", ["fetchSubjects"]),
    goToAddSubject() {
      this.$router.push({  name: 'NewSubjectPage' });
    },
  },
  async mounted() {
    await this.fetchSubjects();
  },
};
</script>

<style scoped>
.subjects-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center; 
  gap: 20px;
  padding: 20px;
  max-width: 1200px; 
  margin: auto;
  margin-top: 70px;
}

.add-subject-btn {
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #ff9800;
  color: white;
  font-size: 24px;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  text-align: center;
  cursor: pointer;
}
</style>