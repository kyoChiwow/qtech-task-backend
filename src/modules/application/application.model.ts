import mongoose, { Schema } from "mongoose";
import { IApplication } from "./application.inteface";

const applicationSchema = new Schema<IApplication>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    resumeLink: {
      type: String,
      required: true,
    },
    coverNote: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Application = mongoose.model("Application", applicationSchema);