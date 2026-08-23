import OpenAI from "openai";
import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express";
import axios from "axios";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import { PDFParse } from "pdf-parse";
import "dotenv/config";

const AI = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export const generateContent = async (req, res) => {
  try {
    console.log("🔥 generateContent CALLED");

    const { userId } = req.auth();
    const { prompt, length } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached! Upgrade to continue.",
      });
    }

    const response = await AI.chat.completions.create({
      model: "gemini-3.6-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: 5000,
    });

    const content = response.choices[0].message.content;

    console.log("CONTENT:");
    console.log(content);

    console.log("FINISH REASON:");
    console.log(response.choices[0].finish_reason);

    await sql`
      INSERT INTO creation (
        user_id,
        prompt,
        content,
        type
      )
      VALUES (
        ${userId},
        ${prompt},
        ${content},
        'article'
      )
    `;

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.json({
      success: true,
      content,
    });
  } catch (error) {
    console.log("❌ ERROR:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Resume

export const resumeReview = async (req, res) => {
  try {
    const { userId } = req.auth();
    const resume = req.file;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "This feature is only available for premium subscription",
      });
    }

    if (!resume) {
      return res.json({
        success: false,
        message: "Please upload a resume",
      });
    }

    if (resume.size > 5 * 1024 * 1024) {
      return res.json({
        success: false,
        message: "Resume file size exceeds allowed size (5MB).",
      });
    }

    const dataBuffer = fs.readFileSync(resume.path);

    const parser = new PDFParse({
      data: dataBuffer,
    });

    const pdfData = await parser.getText();

    await parser.destroy();

    const prompt = `Review the following resume and provide constructive feedback on its strengths, weaknesses and areas for improvement.

Resume Content:

${pdfData.text}`;

    const response = await AI.chat.completions.create({
      model: "gemini-3.6-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: 500,
    });

    const content = response.choices[0].message.content;

    await sql`
      INSERT INTO creation (
        user_id,
        prompt,
        content,
        type
      )
      VALUES (
        ${userId},
        'Review the uploaded resume',
        ${content},
        'resume-review'
      )
    `;

    res.json({
      success: true,
      content,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//IMage
export const generateImage = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached! Upgrade to continue.",
      });
    }

    console.log("1️⃣ Calling Clipdrop...");

    const formData = new FormData();
    formData.append("prompt", prompt);

    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
        },
        responseType: "arraybuffer",
      },
    );

    console.log("2️⃣ Clipdrop SUCCESS");

    const base64Image = `data:image/png;base64,${Buffer.from(
      data,
      "binary",
    ).toString("base64")}`;

    console.log("3️⃣ Calling Cloudinary...");

    const { secure_url } = await cloudinary.uploader.upload(base64Image);

    console.log("4️⃣ Cloudinary SUCCESS");

    await sql`
      INSERT INTO creation (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${secure_url}, 'image')
    `;

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.json({
      success: true,
      content: secure_url,
    });
  } catch (error) {
    console.log("ERROR MESSAGE:", error.message);
    console.log("HTTP CODE:", error.http_code);
    console.log("ERROR:", error);

    res.json({
      success: false,
      message: error.message,
    });
  }
};
