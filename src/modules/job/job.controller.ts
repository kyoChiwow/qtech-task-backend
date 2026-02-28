/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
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
  const { search, category, location } = req.query;
  let filter: any = {};
  if (search) {
    const searchRegex = new RegExp(search as string, "i");
    filter.$or = [
      { title: searchRegex },
      { company: searchRegex },
      { description: searchRegex },
    ];
  }
  if (category) filter.category = category;
  if (location) filter.location = new RegExp(location as string, "i");

  const result = await JobService.getAllJobs(filter);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Jobs fetched successfully",
    data: result,
  });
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
  deleteJobById,
};
