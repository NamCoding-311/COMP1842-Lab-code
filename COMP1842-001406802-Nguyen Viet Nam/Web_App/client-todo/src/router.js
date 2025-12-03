import { createRouter, createWebHistory } from 'vue-router'

// CRUD views
import Words from './views/Words.vue'
import New from './views/New.vue'
import Show from './views/Show.vue'
import Edit from './views/Edit.vue'
import Delete from './views/Delete.vue'

// Learning system views
import FlashcardsView from './views/FlashcardsView.vue'
import TestSettings from './views/TestSettings.vue'
import TestView from './views/TestView.vue'
import TestResult from './views/TestResult.vue'

// QUIZ views
import QuizSettings from "./views/QuizSettings.vue"
import QuizRun from "./views/QuizRun.vue"
import QuizResult from "./views/QuizResult.vue"

const routes = [
    { path: '/', redirect: '/flashcards' },

    // CRUD
    { path: '/words', name: 'Words', component: Words },
    { path: '/words/new', name: 'New', component: New },
    { path: '/words/show/:id', name: 'Show', component: Show },
    { path: '/words/edit/:id', name: 'Edit', component: Edit },
    { path: '/words/delete/:id', name: 'Delete', component: Delete },

    // Flashcards
    { path: '/flashcards', name: 'Flashcards', component: FlashcardsView },

    // TEST SYSTEM
    { path: '/test', name: 'TestSettings', component: TestSettings },
    { path: '/test/run', name: 'TestRun', component: TestView },
    { path: '/test/result', name: 'TestResult', component: TestResult },

    // QUIZ SYSTEM
    { path: '/quiz', name: 'QuizSettings', component: QuizSettings },
    { path: '/quiz/run', name: 'QuizRun', component: QuizRun },
    { path: '/quiz/result', name: 'QuizResult', component: QuizResult },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
