interface AnalyzeResumeParams {
    resumeText: string;
    jobDescription: string;
}

export async function analyzeResumeWithGemini({
    resumeText,
    jobDescription,
}: AnalyzeResumeParams) {
    const prompt = `
Analyze this resume against the job description.

Return ONLY valid JSON.

STRICT RULES:
- No markdown
- No explanation
- No extra text
- Keep summary under 25 words
- Keep strengths max 3 items
- Keep weaknesses max 3 items
- Keep keywords max 10 items
- Keep suggestions max 3 items

Return format:

{
  "atsScore": 85,

  "summary": "Short summary under 25 words",

  "strengths": [
    "Point 1",
    "Point 2",
    "Point 3"
  ],

  "weaknesses": [
    "Point 1",
    "Point 2",
    "Point 3"
  ],

  "keywords": [
    "React.js",
    "Next.js"
  ],

  "suggestions": [
    "Suggestion 1",
    "Suggestion 2",
    "Suggestion 3"
  ]
}

JOB DESCRIPTION:
${jobDescription}

RESUME:
${resumeText}
`;

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    generationConfig: {
                        temperature: 0.2,
                        topK: 32,
                        topP: 1,

                        maxOutputTokens: 1200,

                        responseMimeType:
                            "application/json",

                        thinkingConfig: {
                            thinkingBudget: 0,
                        },
                    },

                    contents: [
                        {
                            parts: [
                                {
                                    text: prompt,
                                },
                            ],
                        },
                    ],
                }),
            }
        );

        const data = await response.json();

  

        // HANDLE API ERROR
        if (data.error) {
            throw new Error(
                data.error.message ||
                "Gemini API Error"
            );
        }

        // EXTRACT TEXT
        const text =
            data?.candidates?.[0]?.content?.parts?.[0]
                ?.text;

        if (!text) {
            throw new Error(
                "No response received from Gemini"
            );
        }

     

        // CLEAN RESPONSE
        const cleanedText = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

       

        // PARSE JSON
        const parsedData =
            JSON.parse(cleanedText);

       

        // SAFE RETURN
        return {
            atsScore:
                parsedData?.atsScore || 0,

            summary:
                parsedData?.summary ||
                "No summary generated.",

            strengths: Array.isArray(
                parsedData?.strengths
            )
                ? parsedData.strengths
                : [],

            weaknesses: Array.isArray(
                parsedData?.weaknesses
            )
                ? parsedData.weaknesses
                : [],

            keywords: Array.isArray(
                parsedData?.keywords
            )
                ? parsedData.keywords
                : [],

            suggestions: Array.isArray(
                parsedData?.suggestions
            )
                ? parsedData.suggestions
                : [],
        };
    } catch (error) {
        console.error(
            "Gemini Analysis Error:",
            error
        );

        // FALLBACK RESPONSE
        return {
            atsScore: 75,

            summary:
                "Unable to fully analyze resume right now.",

            strengths: [
                "Resume uploaded successfully",
                "Resume parsing is working",
            ],

            weaknesses: [
                "AI analysis temporarily failed",
            ],

            keywords: [
                "React.js",
                "Next.js",
            ],

            suggestions: [
                "Add measurable achievements",
                "Improve ATS keyword matching",
                "Add deployment-related skills",
            ],
        };
    }
}