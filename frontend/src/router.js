import { createRouter, createWebHistory } from 'vue-router';
// import store from './store';

// Auth Pages
import LoginPage from './components/pages/auth/LoginPage.vue';
import RegisterPage from './components/pages/auth/RegisterPage.vue';
import LogoutPage from './components/pages/auth/LogoutPage.vue';
import NotFoundPage from './components/pages/NotFoundPage.vue';

// Admin Pages
import AdminDashboard from './components/pages/AdminPages/AdminDashboard.vue';
import QuizManagement from './components/pages/AdminPages/QuizManagement.vue';
import NewSubject from './components/pages/AdminPages/NewSubject.vue';
import NewChapter from './components/pages/AdminPages/NewChapter.vue';
import NewQuestion from './components/pages/AdminPages/NewQuestion.vue';
import NewQuiz from './components/pages/AdminPages/NewQuiz.vue';
import SummaryAdminChart from './components/pages/AdminPages/SummaryAdmin.vue';
import EditChapter from './components/pages/AdminPages/EditChapter.vue';
import EditQuestion from './components/pages/AdminPages/EditQuestion.vue';

// User Pages
import UserDashboard from './components/pages/UserPages/UserDashboard.vue';
import StartQuiz from './components/pages/UserPages/StartQuiz.vue';
import ViewQuiz from './components/pages/UserPages/ViewQuiz.vue';
import TheScores from './components/pages/UserPages/TheScores.vue';
import SummaryUserChart from './components/pages/UserPages/SummaryUser.vue';

// Chart pages
// import BarChart from './components/Charts/BarChart.vue';
// import PieChart from './components/Charts/PieChart.vue';

const routes = [
    // Auth Routes
    { path: '/login', name: 'LoginPage', component: LoginPage },
    { path: '/register', name: 'RegisterPage', component: RegisterPage },
    // Admin Routes
    { path: '/admin/dashboard', name: 'AdminDashboardPage', component: AdminDashboard, meta: { requiresAuth: 'admin' } },
    { path: '/admin/quiz-management', name: 'QuizManagementPage', component: QuizManagement, meta: { requiresAuth: 'admin' } },
    { path: '/admin/new-subject', name: 'NewSubjectPage', component: NewSubject, meta: { requiresAuth: 'admin' } },
    { path: '/admin/new-chapter/:subjectId', name: 'NewChapterPage', component: NewChapter, props: true, meta: { requiresAuth: 'admin' } },
    { path: '/admin/edit-chapter/:chapterId', name: 'EditChapterPage', component: EditChapter, props: true, meta: { requiresAuth: 'admin' } },
    { path: '/admin/edit-question/:questionId', name: 'EditQuestionPage', component: EditQuestion, props: true, meta: { requiresAuth: 'admin' } },
    { path: '/admin/new-question/:quizId', name: 'NewQuestionPage', component: NewQuestion, props: true, meta: { requiresAuth: 'admin' } },
    { path: '/admin/new-quiz', name: 'NewQuizPage', component: NewQuiz, meta: { requiresAuth: 'admin' } },
    { path: '/admin/summary-admin', name: 'SummaryAdminChartPage', component: SummaryAdminChart, meta: { requiresAuth: 'admin' } },

    // User Routes
    { path: '/user/dashboard', name: 'UserDashboardPage', component: UserDashboard, meta: { requiresAuth: 'user' } },
    {
        path: '/start-quiz/:quizId', name: 'StartQuizPage', component: StartQuiz, meta: { requiresAuth: 'user' }, props: route => ({
            fullname: route.params.fullname,
            quiz: JSON.parse(route.query.quizData)
        })
    },
    { path: '/view-quiz/:quizId', name: 'ViewQuizPage', component: ViewQuiz, props: true, meta: { requiresAuth: 'user' } }, // Quiz ID as dynamic route param
    { path: '/scores', name: 'ScoresPage', component: TheScores, meta: { requiresAuth: 'user' } },
    { path: '/summary-user', name: 'SummaryUserChartPage', component: SummaryUserChart, meta: { requiresAuth: 'user' } },


    // Redirect root to user dashboard (or change as needed)
    { path: '/', redirect: '/login', meta: { requiresAuth: false } },
    { path: '/:notFound(.*)', name: 'NotFoundPage', component: NotFoundPage },
    { path: '/logout', name: 'LogoutPage', component: LogoutPage}
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, _, next) => {
    const role = localStorage.getItem('role');

    if (!to.meta.requiresAuth) {
        next();
    } else if (to.meta.requiresAuth === 'admin' && role === 'admin') {
        next();
    } else if (to.meta.requiresAuth === 'user' && role === 'user') {
        next();
    } else {
        next({ name: 'NotFoundPage' , params: { notFound: to.fullPath } });
    }
});


// router.beforeEach((to, from, next) => {
//     const isAuthenticated = store.getters["auth/isAuthenticated"];

//     if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
//         next('/not-found');  // Redirect to NotFoundPage if not logged in
//     } else {
//         next();
//     }
// });


export default router;
