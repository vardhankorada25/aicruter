import {FEEDBACK_PROMPT} from '@/services/constants'
import OpenAI from 'openai';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json({ error: "Feedback generation is not configured" }, { status: 503 });
    }
    const { conversation } = await request.json();
    if (
      !Array.isArray(conversation) ||
      conversation.length === 0 ||
      JSON.stringify(conversation).length > 50000
    ) {
      return NextResponse.json({ error: "Invalid interview conversation" }, { status: 400 });
    }

    const openai = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENROUTER_API_KEY,
    });
    const completions = await openai.chat.completions.create({
      model: "tngtech/deepseek-r1t2-chimera:free",
      messages: [{
        role: "user",
        content: FEEDBACK_PROMPT.replace('{{conversation}}', JSON.stringify(conversation)),
      }],
    });
    const content = completions.choices?.[0]?.message?.content;
    if (!content) throw new Error("Empty response from AI provider");
    return NextResponse.json({ content });
  } catch (error) {
    console.error("Feedback generation failed:", error);
    return NextResponse.json({ error: "Failed to generate interview feedback" }, { status: 500 });
  }
}