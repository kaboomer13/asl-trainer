import { onRequestDelete as __api_learners_js_onRequestDelete } from "/home/user/asl-trainer/functions/api/learners.js"
import { onRequestGet as __api_learners_js_onRequestGet } from "/home/user/asl-trainer/functions/api/learners.js"
import { onRequestPost as __api_learners_js_onRequestPost } from "/home/user/asl-trainer/functions/api/learners.js"
import { onRequestGet as __api_progress_js_onRequestGet } from "/home/user/asl-trainer/functions/api/progress.js"
import { onRequestPut as __api_progress_js_onRequestPut } from "/home/user/asl-trainer/functions/api/progress.js"

export const routes = [
    {
      routePath: "/api/learners",
      mountPath: "/api",
      method: "DELETE",
      middlewares: [],
      modules: [__api_learners_js_onRequestDelete],
    },
  {
      routePath: "/api/learners",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_learners_js_onRequestGet],
    },
  {
      routePath: "/api/learners",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_learners_js_onRequestPost],
    },
  {
      routePath: "/api/progress",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_progress_js_onRequestGet],
    },
  {
      routePath: "/api/progress",
      mountPath: "/api",
      method: "PUT",
      middlewares: [],
      modules: [__api_progress_js_onRequestPut],
    },
  ]