import Vue from "vue";
import VueRouter from "vue-router";
import CharactersPage from "./pages/characters/CharactersPage.vue";
import SingleCharacter from "./pages/SingleCharacter.vue";

Vue.use(VueRouter);

const router = new VueRouter({
  mode: "history",
  routes: [
    { path: "/", component: CharactersPage },
    { path: "/characters", component: SingleCharacter },
  ],
});

export default router;
