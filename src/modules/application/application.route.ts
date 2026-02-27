import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { ApplicationController } from "./application.controller";
import { applicationSchema } from "./application.validation";

const router = Router();

router.post(
  "/create-application",
  validateRequest(applicationSchema),
  ApplicationController.createApplication,
);

export const ApplicationRoutes = router;
