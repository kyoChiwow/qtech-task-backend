import { Router } from "express";
import { JobRoutes } from "../modules/job/job.route";
import { ApplicationRoutes } from "../modules/application/application.route";

export const router = Router();

const moduleRoutes = [
    {
        path: "/job",
        route: JobRoutes,
    },
    {
        path: "/application",
        route: ApplicationRoutes,
    }
]

moduleRoutes.forEach((route) => {
    router.use(route.path, route.route)
})