import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { JobControllers } from "./job.controller";
import { jobSchema } from "./job.validation";

const router = Router();

router.post(
  "/create-job",
  validateRequest(jobSchema),
  JobControllers.createJob,
);

router.get("/get-jobs", JobControllers.getAllJobs);
router.get("/get-job/:id", JobControllers.getJobsById);
router.delete("/delete-job/:id", JobControllers.deleteJobById);

export const JobRoutes = router;
