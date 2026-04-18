import { createApp } from 'vue';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


import TheHeader from './components/layout/TheHeader.vue';
import AdminDashboard from './components/pages/AdminPages/AdminDashboard.vue';
import NewChapter from './components/pages/AdminPages/NewChapter.vue';
import NewQuestion from './components/pages/AdminPages/NewQuestion.vue';
import NewQuiz from './components/pages/AdminPages/NewQuiz.vue';
import NewSubject from './components/pages/AdminPages/NewSubject.vue';
import QuizManagement from './components/pages/AdminPages/QuizManagement.vue';
import SummaryAdminCharts from './components/pages/AdminPages/SummaryAdmin.vue';
import TheScores from './components/pages/UserPages/TheScores.vue';
import StartQuiz from './components/pages/UserPages/StartQuiz.vue';
import SummaryUserCharts from './components/pages/UserPages/SummaryUser.vue';
import UserDashboard from './components/pages/UserPages/UserDashboard.vue';
import ViewQuiz from './components/pages/UserPages/ViewQuiz.vue';
import EditChapter from './components/pages/AdminPages/EditChapter.vue';


import App from './App.vue';
import router from './router.js';
import store from './store/index.js';




const app = createApp(App);

app.component('the-header', TheHeader);
app.component('admin-dashboard', AdminDashboard);
app.component('new-chapter', NewChapter);
app.component('new-question', NewQuestion);
app.component('new-quiz', NewQuiz);
app.component('new-subject', NewSubject);
app.component('quiz-management', QuizManagement);
app.component('summary-admin-charts', SummaryAdminCharts);
app.component('the-scores', TheScores);
app.component('start-quiz', StartQuiz);
app.component('summary-user-charts', SummaryUserCharts);
app.component('user-dashboard', UserDashboard);
app.component('view-quiz', ViewQuiz);
app.component('edit-chapter', EditChapter);

app.config.devtools = true;

app.use(store);
app.use(router);
app.mount('#app');
