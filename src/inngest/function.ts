import { google } from "@ai-sdk/google";
import { inngest } from "./client";
import { generateText } from "ai";

export const demoGenerate = inngest.createFunction(
  { id: "demo-genrate" },
  { event: "demo/generate" },
  async ({ step }) => {
    await step.run("generate-text", async () => {
       return await generateText({
            model: google("gemini-2.0-flash"),
            prompt: 'Write a vegetarian lasagna recipie for 4 people.',
        })
    })
  },
);