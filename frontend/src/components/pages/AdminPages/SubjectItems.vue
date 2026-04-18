<template>
  <div class="subject-card">
    <h3>{{ subject.name }}</h3>
    <table class="chapter-table">
      <thead>
        <tr>
          <th>Chapter Name</th>
          <th>No. of Questions</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="chapter in chapters" :key="chapter.id">
          <td>{{ chapter.name }}</td>
          <td>{{ chapter.numQuestions }}</td>
          <td>
            <div class="action-buttons">
              <button class="edit-btn" @click="editChapter(chapter.id)">Edit</button> /
              <button class="delete-btn" @click="deleteChapter(chapter.id)">Delete</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="button-group">
      <button class="add-chapter-btn" @click="goToNewChapter(subject.id)">+ Chapter</button>
      <button class="delete-subject-btn" @click="deleteSubject(subject.id)">- Subject</button>
    </div>
  </div>
</template>

<script>
export default {
  props: ["subject", "chapters"],

  methods: {
    async deleteChapter(chapterId) {
      await this.$store.dispatch("chapters/deleteChapter", chapterId);
      alert("Chapter deleted");
    },
    async deleteSubject(subjectId) {
      await this.$store.dispatch("subjects/deleteSubject", subjectId);
      alert("Subject deleted");
    },
    editChapter(chapterId) {
      
      this.$router.push({ name: 'EditChapterPage' , params: { chapterId }});
    },
    goToNewChapter(subjectId) {
      this.$router.push(`/admin/new-chapter/${subjectId}`);
    },
  },
};
</script>

<style scoped>

.subject-card {
  background: white;
  border-radius: 8px;
  padding: 15px;
  border: 2px solid #000;
  flex: 1 1 calc(25% - 20px); 
  max-width: 400px;
  min-width: 350px;
  text-align: center;
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
}


@media (max-width: 1024px) {
  .subject-card {
    flex: 1 1 calc(50% - 20px);
  }
}
@media (max-width: 600px) {
  .subject-card {
    flex: 1 1 100%; 
  }
}


h3 {
  text-align: center;
  font-weight: bold;
  margin-bottom: 10px;
}


.chapter-table {
  width: 100%;
  table-layout: fixed; 
  margin-top: 10px;
}

.chapter-table th {
  word-wrap: break-word;
  overflow-wrap: break-word;
  text-align: center;
}

.chapter-table td {
  border: 1px solid #ddd;
  text-align: center;
  padding: 8px;
  font-size: 14px;
  width: 80px; 
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: normal;
}


.button-group {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  gap: 8px;
}


button {
  border: none;
  padding: 8px 12px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  transition: 0.3s;
}



.action-buttons {
  display: flex;
  flex-direction: column; 
  gap: 3px; 
}

.action-buttons button {
  font-size: 10px; 
  padding: 3px 6px;
  border-radius: 5px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: 0.2s;
}


.edit-btn {
  background: #d9eaff; 
  color: #0056b3; 
  border: 1px solid #0056b3;
}
.edit-btn:hover {
  background: #c6e0ff;
  border-color: #003d80;
}


.delete-btn {
  background: #ffdddd; 
  color: #b30000; 
  border: 1px solid #b30000;
}
.delete-btn:hover {
  background: #ffcccc;
  border-color: #800000;
}


.add-chapter-btn {
  background: #ffcccb;
  width: 48%;
  border-radius: 6px;
}
.add-chapter-btn:hover {
  background: #ffb3b3;
}


.delete-subject-btn {
  background: #ff4d4d;
  color: white;
  width: 48%;
  border-radius: 6px;
}
.delete-subject-btn:hover {
  background: #d32f2f;
}
</style>
