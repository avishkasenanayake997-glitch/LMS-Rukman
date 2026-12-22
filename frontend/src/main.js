import { createApp } from "vue";
import App from "./App.vue";
import router from "./router.js";
import { loadBoot } from "./store.js";
import "./style.css";

loadBoot().finally(() => createApp(App).use(router).mount("#app"));
