import httpStatus from 'http-status-codes';
import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { ApplicationService } from "./application.service";
import { sendResponse } from "../../utils/sendResponse";

const createApplication = catchAsync(async (req: Request, res: Response) => {
    const result = await ApplicationService.createApplication(req.body);

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: "Application created successfully",
        data: result,
    });
});

export const ApplicationController = {
    createApplication
}