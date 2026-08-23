import express from "express";
import multer from "multer";

import { auth } from "../middlewares/auth.js";

import {
  generateContent,
  generateImage,
  resumeReview,
} from "../controllers/aiController.js";


const aiRouter = express.Router();


// Multer configuration
const upload = multer({
  dest: "uploads/",
});


// Routes

aiRouter.post(
  "/write-content",
  auth,
  generateContent
);

aiRouter.post(
  "/generate-images",
  auth,
  generateImage
);

aiRouter.post(
  "/review-resume",
  upload.single("resume"),
  auth,
  resumeReview
);


export default aiRouter;