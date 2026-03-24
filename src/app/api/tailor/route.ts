import Groq from "groq-sdk";
import { buildTailorPrompt } from "@/lib/prompts";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { latex, jd } = await req.json();

    if (!latex || !jd) {
      return NextResponse.json(
        { error: "Both LaTeX code and Job Description are required." },
        { status: 400 }
      );
    }

    const prompt = buildTailorPrompt(latex, jd);

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 8000,
    });

    const tailoredLatex = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ tailoredLatex });
  } catch (error) {
    console.error("Groq API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}