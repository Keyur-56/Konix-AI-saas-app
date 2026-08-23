import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import { v2 as cloudinary } from "cloudinary";

import aiRouter from "./routes/aiRoutes.js";
import connectCloudinary from "./configs/cloudinary.js";

const app = express();

await connectCloudinary();

try {
  const result = await cloudinary.uploader.upload(
    "https://res.cloudinary.com/demo/image/upload/sample.jpg"
  );

  console.log("UPLOAD SUCCESS:", result.secure_url);
} catch (error) {
  console.log("UPLOAD FAILED");
  console.log("message:", error.message);
  console.log("http_code:", error.http_code);
  console.log("name:", error.name);
}

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

app.get("/", (req, res) => res.send("Server is live!"));

app.use(requireAuth());

app.use("/api/ai", aiRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server is running on PORT", PORT);
});