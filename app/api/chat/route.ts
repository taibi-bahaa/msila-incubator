import { NextResponse } from "next/server";

const knowledgeBase = [
  {
    keywords: ["topics", "what can you", "questions", "faq", "most asked"],
    response:
      "I can help with four main BISpace topics: Decree 1275 applications, incubator facilities such as FabLab and BioLab, funding and mentorship pathways, and technical issues like login or file upload problems. You can also choose one of the topic buttons in the support widget to see the most asked FAQs.",
  },
  {
    keywords: ["1275", "decree", "thesis", "startup", "graduation"],
    response:
      "Ministerial Decree 1275 allows university students to substitute their traditional graduation thesis with the creation of a recognized startup or by filing a patent. You can apply directly through the 'Submit Project' button on our homepage!",
  },
  {
    keywords: ["stats", "patents", "projects", "success", "numbers"],
    response:
      "Official incubator data lists 287 registered projects under Decree 1275, 548 enrolled students, 151 discussed projects, and 264 students who discussed their 1275 projects. The incubator also reports 202 patent files deposited with INAPI and 17 graduated startups.",
  },
  {
    keywords: ["fablab", "biolab", "lab", "equipment", "bispace", "1000"],
    response:
      "Our 1,000sqm facility includes a Manufacturing FabLab for 3D printing and hardware prototyping, and a specialized Biological Innovations Lab for biotech research. Students can generate a QR Access code from their dashboard.",
  },
  {
    keywords: ["contact", "support", "ticket", "email"],
    response:
      "If you need human assistance, you can open a support ticket directly from your dashboard, or email us at incubator@univ-msila.dz.",
  },
  {
    keywords: ["history", "established", "182", "113", "label", "first"],
    response:
      "The University of M'sila Business Incubator was formally established by Ministerial Decree No. 182 on May 27, 2019, reinforced by Decree No. 113 in 2020, and became the first university incubator in the national higher education sector to obtain the official Business Incubator label in 2021.",
  },
  {
    keywords: ["training", "program", "incubation", "workshop", "seminar"],
    response:
      "The incubator runs pre-incubation awareness meetings, an incubation program of more than 85 training hours, and post-incubation follow-up. Training covers business models, pitching, AI, biology, digital marketing, funding, and legal or administrative readiness.",
  },
  {
    keywords: ["inapi", "patent", "intellectual", "property", "براءة"],
    response:
      "For patent-ready ideas, the incubator coordinates with INAPI, the Algerian National Institute of Industrial Property, to help students and researchers protect innovations through patent filing.",
  },
  {
    keywords: ["startup.dz", "labeling", "labelling", "funding", "asf"],
    response:
      "BISpace guides eligible teams through startup.dz registration and innovative project labelling so they can become more prepared for funding pathways and national startup support programs.",
  },
  {
    keywords: ["apply", "application", "kyc", "student id", "selfie", "submit"],
    response:
      "To apply, open the Apply Now page, enter your student information, create your account, upload your official Student ID and verification selfie, then submit your Decree 1275 project for administrator review.",
  },
  {
    keywords: ["حاضنة", "المسيلة", "مشروع", "طالب", "مؤسسة ناشئة"],
    response:
      "حاضنة أعمال جامعة المسيلة تساعد الطلبة على تحويل مشاريع التخرج إلى براءات اختراع أو مؤسسات ناشئة، مع مرافقة في التدريب، النمذجة التجارية، حماية الملكية الفكرية، والتحضير للعروض أمام لجان التقييم.",
  },
] as const;

const fallbackResponse =
  "I am the BISpace AI Assistant. I can answer questions about Decree 1275, BISpace facilities, patent support, startup.dz labelling, incubator statistics, and application steps. For specific technical issues, please open a Support Ticket in your dashboard.";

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
