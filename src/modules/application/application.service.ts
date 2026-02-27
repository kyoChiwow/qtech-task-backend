import { IApplication } from "./application.inteface";
import { Application } from "./application.model";

const createApplication = async (payload: Partial<IApplication>) => {
    const application = await Application.create(payload);

    return application;
}


export const ApplicationService = {
    createApplication
}