import { clerkClient } from "@clerk/express";

export const auth = async (req, res, next) => {
  try {
    console.log("🔥 AUTH MIDDLEWARE CALLED");

    const { userId, has } = await req.auth();

    console.log("👤 User ID:", userId);

    const hasPremiumPlan = await has({
      plan: "premium",
    });

    console.log("💎 Premium:", hasPremiumPlan);

    const user = await clerkClient.users.getUser(userId);

    console.log("✅ Clerk user found");

    if (!hasPremiumPlan && user.privateMetadata.free_usage) {
      req.free_usage = user.privateMetadata.free_usage;
    } else {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: 0,
        },
      });

      req.free_usage = 0;
    }

    req.plan = hasPremiumPlan ? "premium" : "free";

    console.log("📦 Plan:", req.plan);
    console.log("📊 Free usage:", req.free_usage);

    console.log("➡️ Calling generateContent...");

    next();

  } catch (error) {
    console.error("❌ AUTH ERROR:", error);

    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};