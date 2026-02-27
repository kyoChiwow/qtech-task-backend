import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { JobService } from "./job.service";

const createJob = catchAsync(async (req: Request, res: Response) => {
  const result = await JobService.createJob(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Job created successfully",
    data: result,
  });
});

const getAllJobs = catchAsync(async (req: Request, res: Response) => {
    const result = await JobService.getAllJobs();

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Jobs fetched successfully",
      data: result.data,
      meta: result.meta,
    })
});

const getJobsById = catchAsync(async (req: Request, res: Response) => {
  const result = await JobService.getJobById(req.params.id as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Job fetched successfully",
    data: result,
  });
});

const deleteJobById = catchAsync(async (req: Request, res: Response) => {
  const result = await JobService.deleteJob(req.params.id as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Job deleted successfully",
    data: result,
  });
});

export const JobControllers = {
  createJob,
  getAllJobs,
  getJobsById,
  deleteJobById
};
