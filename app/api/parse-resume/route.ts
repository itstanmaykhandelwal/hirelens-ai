import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

async function extractPdfText(buffer: Buffer): Promise<string> {
    const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");

    const loadingTask = pdfjs.getDocument({
        data: new Uint8Array(buffer),
        useSystemFonts: true,
        disableFontFace: true,
        verbosity: 0,
    });

    const pdf = await loadingTask.promise;

    const pages: string[] = [];

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();

        let pageText = "";

        for (const item of content.items) {
            if (!("str" in item)) continue;

            pageText += item.str;
            pageText += item.hasEOL ? "\n" : " ";
        }

        pages.push(pageText);
        page.cleanup();
    }

    await pdf.destroy();

    return pages
        .join("\n\n")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/[ \t]{2,}/g, " ")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get("file");

        if (!file || typeof file === "string") {
            return NextResponse.json(
                { error: "No file uploaded" },
                { status: 400 }
            );
        }

        if (file.size > MAX_FILE_SIZE) {
            return NextResponse.json(
                { error: "File is larger than 5MB" },
                { status: 413 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        if (buffer.subarray(0, 1024).indexOf("%PDF-") === -1) {
            return NextResponse.json(
                { error: "Uploaded file is not a valid PDF" },
                { status: 400 }
            );
        }

        const text = await extractPdfText(buffer);

        if (!text) {
            return NextResponse.json(
                {
                    error:
                        "No selectable text found. The PDF may be a scanned image.",
                },
                { status: 422 }
            );
        }

        return NextResponse.json({ text });
    } catch (error) {
        console.error("PDF parse error:", error);

        return NextResponse.json(
            { error: "Failed to parse PDF" },
            { status: 500 }
        );
    }
}