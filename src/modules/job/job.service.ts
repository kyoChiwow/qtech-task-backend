import { IJob } from "./job.interface";
import { Job } from "./job.model"

const createJob = async (payload: Partial<IJob>) => {
    const job = await Job.create(payload);

    return job;
}

const getAllJobs = async () => {
    const jobs = await Job.find({});

    const totalJobs = await Job.countDocuments();

    return {
        data: jobs,
        meta: {
            total: totalJobs,
        }
    }
}

const getJobById = async (id: string) => {
    const job = await Job.findById(id);

    return job;
}

const deleteJob = async (id: string) => {
    const job = await Job.findByIdAndDelete(id);

    return job;
}

export const JobService = {
    createJob,
    getAllJobs,
    getJobById,
    deleteJob
}