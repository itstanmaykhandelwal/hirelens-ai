import { NextResponse } from "next/server";

import { analyzeResumeWithGemini } from "@/services/gemini.service";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const {
            resumeText,
            jobDescription,
        } = body;

        if (!resumeText || !jobDescription) {
            return NextResponse.json(
                {
                    error: "Missing required fields",
                },
                {
                    status: 400,
                }
            );
        }

        const analysis =
            await analyzeResumeWithGemini({
                resumeText,
                jobDescription,
            });

        return NextResponse.json(analysis);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                error: "Failed to analyze resume",
            },
            {
                status: 500,
            }
        );
    }
}