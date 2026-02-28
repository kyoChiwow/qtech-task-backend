/* eslint-disable @typescript-eslint/no-explicit-any */
import { IJob } from "./job.interface";
import { Job } from "./job.model";

const createJob = async (payload: Partial<IJob>) => {
  const job = await Job.create(payload);

  return job;
};

const getAllJobs = async (filter: any = {}) => {
  const jobs = await Job.find(filter).sort({ createdAt: -1 });
  const totalJobs = await Job.countDocuments(filter);
  return {
    data: jobs,
    meta: {
      total: totalJobs,
    },
  };
};

const getJobById = async (id: string) => {
  const job = await Job.findById(id);

  return job;
};

const deleteJob = async (id: string) => {
  const job = await Job.findByIdAndDelete(id);

  return job;
};

export const JobService = {
  createJob,
  getAllJobs,
  getJobById,
  deleteJob,
};
