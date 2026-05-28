import { NextResponse } from "next/server";

const knowledgeBase = [
  {
    keywords: ["1275", "decree", "thesis", "startup"],
    response:
      "Ministerial Decree 1275 allows university students to substitute their traditional graduation thesis with the creation of a recognized startup or by filing a patent. You can apply directly through the 'Submit Project' button on our homepage!",
  },
  {
    keywords: ["stats", "patents", "projects", "success"],
    response:
      "The M'sila Incubator currently supports 61 incubated students across 39 active projects. We have a 1:1 ratio of projects to registered patents, with 39 patents filed, and 26 startups operating under Decree 1275.",
  },
  {
    keywords: ["fablab", "biolab", "lab", "equipment"],
    response:
      "Our 1,000sqm facility includes a Manufacturing FabLab for 3D printing and hardware prototyping, and a specialized Biological Innovations Lab for biotech research. Students can generate a QR Access code from their dashboard.",
  },
  {
    keywords: ["contact", "support", "ticket"],
    response:
      "If you need human assistance, you can open a support ticket directly from your dashboard, or email us at incubator@univ-msila.dz.",
  },
] as const;

const fallbackResponse =
  "I am the BISpace AI Assistant. I can answer questions about Decree 1275, our facilities, or our statistics. For specific technical issues, please open a Support Ticket in your dashboard.";

function wait(milliseconds: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    message?: string;
  } | null;
  const message = body?.message?.trim();

  if (!message) {
    return NextResponse.json(
      { error: "A message is required." },
      { status: 400 },
    );
  }

  const normalizedMessage = message.toLowerCase();
  const matchedEntry = knowledgeBase.find((entry) =>
    entry.keywords.some((keyword) => normalizedMessage.includes(keyword)),
  );

  await wait(1000);

  return NextResponse.json({
    message: matchedEntry?.response ?? fallbackResponse,
  });
}
