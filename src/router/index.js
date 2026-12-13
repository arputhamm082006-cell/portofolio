import { createRouter, createWebHistory } from 'vue-router';
import LandingPage from '../views/LandingPage.vue';
import DocsPage from '../views/DocsPage.vue';
import AboutMe from '../components/sections/AboutMe.vue';
import ContactDetails from '../components/sections/ContactDetails.vue';
import WorkExperience from '../components/sections/WorkExperience.vue';
import CareerSkills from '../components/sections/CareerSkills.vue';
import ProjectsDisplay from '../components/sections/ProjectsDisplay.vue';
import InterestsPage from '../components/sections/InterestsPage.vue';
import CvDownload from '../components/sections/CvDownload.vue';
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'landing',
            component: LandingPage,
        },
        {
            path: '/docs',
            name: 'documentation',
            component: DocsPage,
            children: [
                { path: 'about', name: 'AboutMe', component: AboutMe },
                { path: 'contact', name: 'Contact', component: ContactDetails },
                { path: 'work', name: 'WorkExperience', component: WorkExperience },
                { path: 'skills', name: 'Skills', component: CareerSkills },
                { path: 'projects', name: 'Projects', component: ProjectsDisplay },
                { path: 'interests', name: 'Interests', component: InterestsPage },
                { path: 'cv', name: 'CV', component: CvDownload },
            ],
        },
    ],
});
export default router;
