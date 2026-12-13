import { NextResponse } from "next/server";
import { QUESTIONS_PROMPT } from "@/services/constants";
import OpenAI from "openai";

export async function POST(request) {
  try {
    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json({ error: "Question generation is not configured" }, { status: 503 });
    }

    const body = await request.json();
    const { jobPosition, jobDescription, duration, type } = body ?? {};
    if (
      typeof jobPosition !== "string" ||
      typeof jobDescription !== "string" ||
      !jobPosition.trim() ||
      !jobDescription.trim() ||
      jobPosition.length > 160 ||
      jobDescription.length > 8000 ||
      !["5", "15", "30", "45", "60"].includes(String(duration)) ||
      !Array.isArray(type) ||
      type.length === 0 ||
      type.some((item) => typeof item !== "string")
    ) {
      return NextResponse.json({ error: "Invalid interview details" }, { status: 400 });
    }

    const FINAL_PROMPT = QUESTIONS_PROMPT
      .replace("{{jobTitle}}", jobPosition.trim())
      .replace("{{jobDescription}}", jobDescription.trim())
      .replace("{{duration}}", String(duration))
      .replace("{{type}}", type.join(", "));
    const openai = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENROUTER_API_KEY,
    });

    const completions = await openai.chat.completions.create({
      model: "tngtech/deepseek-r1t2-chimera:free",
      messages: [
        {
          role: "user",
          content: FINAL_PROMPT,
        },
      ],
    });

    if (!completions.choices?.[0]?.message?.content) {
      throw new Error("Invalid response from OpenRouter API");
    }

    return NextResponse.json({ content: completions.choices[0].message.content });
  } catch (e) {
    console.error("Question generation failed:", e);
    return NextResponse.json(
      { error: "Failed to generate interview questions" },
      { status: 500 }
    );
  }
}