import { createStore } from "vuex";

import subjectModule from "./modules/Subject/subjectModule";
import quizModule from "./modules/Quiz/quizModule";
import questionModule from "./modules/Question/questionModule";
import chapterModule from "./modules/Chapter/chapterModule";
import authModule from "./modules/Auth/authModule";
import resultModule from "./modules/User/resultModule";
import searchModule from "./modules/search/searchModule";

const store = createStore({
    modules: {
        subjects: subjectModule,
        quizzes: quizModule,
        questions: questionModule,
        chapters: chapterModule,
        auth: authModule,
        result: resultModule,
        search: searchModule
    },
    
});

export default store;
