"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck2,
  Cpu,
  FileBadge2,
  GraduationCap,
  Handshake,
  Lightbulb,
  Microscope,
  PenTool,
  Rocket,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import {
  type SiteLocale,
  useSitePreferences,
} from "@/components/preferences/site-preferences-provider";

const pathwayIcons = [GraduationCap, UsersRound, Rocket] as const;
const facilityIcons = [Building2, Cpu, Microscope] as const;
const facilityVisuals = [
  {
    image: "/mockups/facility-coworking.png",
    className: "md:col-span-2 md:row-span-2",
  },
  { image: "/mockups/facility-fablab.png", className: "" },
  { image: "/mockups/facility-biolab.png", className: "" },
] as const;
const programIcons = [CalendarCheck2, PenTool, FileBadge2, BadgeCheck] as const;

const homeCopy: Record<
  SiteLocale,
  {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      apply: string;
      facilities: string;
      logoTagline: string;
      trustEyebrow: string;
      trustTitle: string;
      trustText: string;
      trustBadge: string;
      identityEyebrow: string;
      identityTitle: string;
      incubatorLabel: string;
    };
    stats: { value: string; label: string }[];
    decree: { eyebrow: string; title: string; text: string };
    pathway: { title: string; text: string }[];
    facilities: { eyebrow: string; title: string; text: string };
    facilityCards: { title: string; eyebrow: string; text: string }[];
    programs: { eyebrow: string; title: string; text: string };
    programCards: { title: string; text: string }[];
    momentum: { eyebrow: string; title: string; text: string };
    timeline: { year: string; title: string; text: string }[];
    disciplines: { eyebrow: string; title: string; text: string };
    faculties: string[];
    cta: { title: string; text: string; apply: string; login: string };
  }
> = {
  en: {
    hero: {
      eyebrow: "Fourth Generation University Ecosystem",
      title: "Transform Your Thesis Into a Startup.",
      subtitle:
        "Join the Fourth Generation University Ecosystem at M'sila. Build with mentors, protect your invention, and move from graduation project to market-ready venture.",
      apply: "Apply for Incubation",
      facilities: "Explore Facilities",
      logoTagline: "Your first step to innovation and success",
      trustEyebrow: "Official incubator pathway",
      trustTitle: "KYC, mentorship, lab access, and pitch readiness in one flow.",
      trustText:
        "BISpace connects the public application, student dashboard, professor review, and director pitch scheduling into one digital ecosystem.",
      trustBadge: "Designed for Decree 1275",
      identityEyebrow: "Official identity",
      identityTitle:
        "Built around the University of M'sila incubator ecosystem.",
      incubatorLabel: "University of M'sila",
    },
    stats: [
      { value: "287", label: "Decree 1275 projects" },
      { value: "548", label: "Students enrolled" },
      { value: "202", label: "Patent files with INAPI" },
      { value: "85h+", label: "Incubation training" },
    ],
    decree: {
      eyebrow: "Decree 1275 Track",
      title: "A founder pathway built for university students.",
      text: "The incubator helps students turn graduation work into a startup or patent-backed project through structured accompaniment.",
    },
    pathway: [
      {
        title: "Student Idea",
        text: "Start from your thesis, research result, or market problem.",
      },
      {
        title: "Mentorship Sprint",
        text: "Validate the business model with professors, coaches, and lab teams.",
      },
      {
        title: "Patent or Startup",
        text: "Move toward INAPI protection, startup.dz labelling, and pitch readiness.",
      },
    ],
    facilities: {
      eyebrow: "Infrastructure & Facilities",
      title: "Prototype, test, and pitch inside BISpace.",
      text: "The incubator space expanded into a modern two-story hub designed for coworking, manufacturing experiments, and biological innovation.",
    },
    facilityCards: [
      {
        title: "BISpace Campus",
        eyebrow: "1,000sqm two-story hub",
        text: "A modern incubator environment built for coworking, coaching, prototyping, and pitch preparation.",
      },
      {
        title: "Manufacturing FabLab",
        eyebrow: "Prototype faster",
        text: "Hardware experimentation, 3D printing workflows, and product iteration for student founders.",
      },
      {
        title: "Biological Innovations Lab",
        eyebrow: "Research to venture",
        text: "Specialized support for biotech, health, biology, and laboratory-based innovation.",
      },
    ],
    programs: {
      eyebrow: "Programs",
      title: "Support from awareness to post-incubation.",
      text: "M'sila's incubator model combines training, intellectual property, lab access, and enterprise readiness into a clear student-founder journey.",
    },
    programCards: [
      {
        title: "Pre-incubation",
        text: "Awareness meetings and scientific seminars for students and researchers with innovative ideas.",
      },
      {
        title: "Business Design",
        text: "BMC, pitching, digital marketing, communication, legal setup, and funding readiness.",
      },
      {
        title: "Patent Support",
        text: "Coordination with INAPI to protect student and researcher inventions through patent filing.",
      },
      {
        title: "Startup Labelling",
        text: "Guidance for startup.dz registration and innovative project labelling pathways.",
      },
    ],
    momentum: {
      eyebrow: "Institutional Momentum",
      title: "From first label to national recognition.",
      text: "The incubator was recognized for national-level results in startups established and patents deposited, creating a strong base for the next generation of M'sila founders.",
    },
    timeline: [
      {
        year: "2018",
        title: "Origin",
        text: "The incubator concept emerged from the Autumn University event at Mohamed Boudiaf University.",
      },
      {
        year: "2019",
        title: "Ministerial Decree 182",
        text: "The University of M'sila Business Incubator was formally established on May 27, 2019.",
      },
      {
        year: "2021",
        title: "National Label",
        text: "M'sila became the first university incubator in the sector to secure the official incubator label.",
      },
    ],
    disciplines: {
      eyebrow: "Open to all disciplines",
      title: "Innovation does not belong to one faculty.",
      text: "Decree 1275 activity at M'sila spans science, technology, economics, informatics, law, social sciences, and institute programs.",
    },
    faculties: [
      "Science",
      "Technology",
      "Mathematics and Informatics",
      "Economics and Management",
      "Law and Political Science",
      "Humanities and Social Sciences",
    ],
    cta: {
      title: "Build the venture your thesis is pointing toward.",
      text: "Apply to BISpace, move through administrator review, and enter the mentorship pipeline built for University of M'sila founders.",
      apply: "Start Application",
      login: "Access BISpace",
    },
  },
  fr: {
    hero: {
      eyebrow: "Écosystème universitaire de quatrième génération",
      title: "Transformez votre mémoire en startup.",
      subtitle:
        "Rejoignez l'écosystème universitaire de quatrième génération à M'sila. Construisez avec des mentors, protégez votre invention et passez du projet de fin d'études au marché.",
      apply: "Demander l'incubation",
      facilities: "Explorer les espaces",
      logoTagline: "Votre premier pas vers l'innovation et la réussite",
      trustEyebrow: "Parcours officiel d'incubation",
      trustTitle: "KYC, mentorat, accès aux laboratoires et préparation au pitch.",
      trustText:
        "BISpace relie la candidature publique, le tableau de bord étudiant, la revue professorale et la planification des pitchs dans un seul écosystème numérique.",
      trustBadge: "Conçu pour l'arrêté 1275",
      identityEyebrow: "Identité officielle",
      identityTitle:
        "Construit autour de l'écosystème de l'incubateur de l'Université de M'sila.",
      incubatorLabel: "Université de M'sila",
    },
    stats: [
      { value: "287", label: "projets Arrêté 1275" },
      { value: "548", label: "étudiants inscrits" },
      { value: "202", label: "dossiers de brevets INAPI" },
      { value: "85h+", label: "formation en incubation" },
    ],
    decree: {
      eyebrow: "Parcours Arrêté 1275",
      title: "Un parcours fondateur pensé pour les étudiants.",
      text: "L'incubateur aide les étudiants à transformer leur travail de fin d'études en startup ou en projet soutenu par un brevet.",
    },
    pathway: [
      {
        title: "Idée étudiante",
        text: "Partez de votre mémoire, d'un résultat de recherche ou d'un problème de marché.",
      },
      {
        title: "Sprint de mentorat",
        text: "Validez le modèle économique avec les professeurs, coachs et équipes de laboratoire.",
      },
      {
        title: "Brevet ou startup",
        text: "Avancez vers la protection INAPI, le label startup.dz et la préparation au pitch.",
      },
    ],
    facilities: {
      eyebrow: "Infrastructure & espaces",
      title: "Prototypez, testez et pitchez dans BISpace.",
      text: "L'espace d'incubation s'est développé en hub moderne de deux niveaux pour le coworking, la fabrication et l'innovation biologique.",
    },
    facilityCards: [
      {
        title: "Campus BISpace",
        eyebrow: "Hub de 1 000 m² sur deux niveaux",
        text: "Un environnement moderne pour coworking, coaching, prototypage et préparation des pitchs.",
      },
      {
        title: "FabLab de fabrication",
        eyebrow: "Prototyper plus vite",
        text: "Expérimentation matérielle, impression 3D et itération produit pour fondateurs étudiants.",
      },
      {
        title: "Laboratoire d'innovations biologiques",
        eyebrow: "Recherche vers projet",
        text: "Soutien spécialisé pour biotech, santé, biologie et innovation fondée sur laboratoire.",
      },
    ],
    programs: {
      eyebrow: "Programmes",
      title: "Un accompagnement de la sensibilisation au post-incubation.",
      text: "Le modèle de M'sila combine formation, propriété intellectuelle, accès aux laboratoires et préparation entrepreneuriale.",
    },
    programCards: [
      {
        title: "Pré-incubation",
        text: "Rencontres de sensibilisation et séminaires scientifiques pour porteurs d'idées innovantes.",
      },
      {
        title: "Design business",
        text: "BMC, pitch, marketing digital, communication, cadre légal et préparation au financement.",
      },
      {
        title: "Soutien aux brevets",
        text: "Coordination avec l'INAPI pour protéger les inventions étudiantes et de recherche.",
      },
      {
        title: "Labellisation startup",
        text: "Accompagnement pour startup.dz et les parcours de labellisation de projets innovants.",
      },
    ],
    momentum: {
      eyebrow: "Dynamique institutionnelle",
      title: "Du premier label à la reconnaissance nationale.",
      text: "L'incubateur a été reconnu pour ses résultats nationaux en startups créées et brevets déposés.",
    },
    timeline: [
      {
        year: "2018",
        title: "Origine",
        text: "Le concept d'incubateur émerge lors de l'Université d'automne à l'Université Mohamed Boudiaf.",
      },
      {
        year: "2019",
        title: "Arrêté ministériel 182",
        text: "L'incubateur de l'Université de M'sila est officiellement créé le 27 mai 2019.",
      },
      {
        year: "2021",
        title: "Label national",
        text: "M'sila devient le premier incubateur universitaire du secteur à obtenir le label officiel.",
      },
    ],
    disciplines: {
      eyebrow: "Ouvert à toutes les disciplines",
      title: "L'innovation n'appartient pas à une seule faculté.",
      text: "L'activité Arrêté 1275 à M'sila couvre sciences, technologie, économie, informatique, droit et sciences sociales.",
    },
    faculties: [
      "Sciences",
      "Technologie",
      "Mathématiques et informatique",
      "Économie et gestion",
      "Droit et sciences politiques",
      "Sciences humaines et sociales",
    ],
    cta: {
      title: "Construisez l'entreprise que votre mémoire annonce.",
      text: "Postulez à BISpace, passez la revue administrative et entrez dans le parcours de mentorat.",
      apply: "Commencer la candidature",
      login: "Accéder à BISpace",
    },
  },
  ar: {
    hero: {
      eyebrow: "منظومة جامعة الجيل الرابع",
      title: "حوّل مذكرة تخرجك إلى شركة ناشئة.",
      subtitle:
        "انضم إلى منظومة جامعة الجيل الرابع في المسيلة. ابنِ مشروعك مع الموجهين، واحمِ ابتكارك، وانتقل من مشروع تخرج إلى مبادرة جاهزة للسوق.",
      apply: "قدّم للاحتضان",
      facilities: "استكشف المرافق",
      logoTagline: "خطوتك الأولى نحو الابتكار والنجاح",
      trustEyebrow: "مسار احتضان رسمي",
      trustTitle: "التحقق، المرافقة، دخول المخابر، والتحضير للعرض في مسار واحد.",
      trustText:
        "يربط BISpace بين طلبات التسجيل، لوحة الطالب، مراجعة الأستاذ، وجدولة عروض المدير داخل منظومة رقمية واحدة.",
      trustBadge: "مصمم للقرار 1275",
      identityEyebrow: "الهوية الرسمية",
      identityTitle: "منصة مبنية حول منظومة حاضنة أعمال جامعة المسيلة.",
      incubatorLabel: "جامعة المسيلة",
    },
    stats: [
      { value: "287", label: "مشروع ضمن القرار 1275" },
      { value: "548", label: "طالب مسجل" },
      { value: "202", label: "ملف براءة لدى INAPI" },
      { value: "85h+", label: "تكوين في الاحتضان" },
    ],
    decree: {
      eyebrow: "مسار القرار 1275",
      title: "مسار مؤسس موجه لطلبة الجامعة.",
      text: "تساعد الحاضنة الطلبة على تحويل مشاريع التخرج إلى شركات ناشئة أو مشاريع مدعومة ببراءات اختراع.",
    },
    pathway: [
      {
        title: "فكرة الطالب",
        text: "ابدأ من مذكرة التخرج أو نتيجة بحثية أو مشكلة حقيقية في السوق.",
      },
      {
        title: "مرافقة مكثفة",
        text: "تحقق من نموذج العمل مع الأساتذة والمدربين وفرق المخابر.",
      },
      {
        title: "براءة أو شركة ناشئة",
        text: "تقدم نحو حماية INAPI، ووسم startup.dz، والتحضير للعرض النهائي.",
      },
    ],
    facilities: {
      eyebrow: "البنية التحتية والمرافق",
      title: "صمّم، اختبر، واعرض مشروعك داخل BISpace.",
      text: "تطورت الحاضنة إلى فضاء حديث بطابقين للعمل المشترك، التجارب التصنيعية، والابتكار البيولوجي.",
    },
    facilityCards: [
      {
        title: "حرم BISpace",
        eyebrow: "فضاء 1000 م² بطابقين",
        text: "بيئة حديثة للعمل المشترك، التوجيه، النمذجة، والتحضير للعروض.",
      },
      {
        title: "FabLab التصنيع",
        eyebrow: "نمذجة أسرع",
        text: "تجارب عتادية، طباعة ثلاثية الأبعاد، وتطوير المنتجات لرواد الأعمال الطلبة.",
      },
      {
        title: "مخبر الابتكارات البيولوجية",
        eyebrow: "من البحث إلى المشروع",
        text: "دعم متخصص للتكنولوجيا الحيوية، الصحة، البيولوجيا، والابتكار المخبري.",
      },
    ],
    programs: {
      eyebrow: "البرامج",
      title: "مرافقة من التحسيس إلى ما بعد الاحتضان.",
      text: "يجمع نموذج حاضنة المسيلة بين التكوين، الملكية الفكرية، دخول المخابر، والتحضير المقاولاتي.",
    },
    programCards: [
      {
        title: "ما قبل الاحتضان",
        text: "لقاءات تحسيسية وندوات علمية للطلبة والباحثين أصحاب الأفكار المبتكرة.",
      },
      {
        title: "تصميم الأعمال",
        text: "نموذج العمل، العرض، التسويق الرقمي، التواصل، الإطار القانوني، والتمويل.",
      },
      {
        title: "دعم البراءات",
        text: "تنسيق مع INAPI لحماية اختراعات الطلبة والباحثين.",
      },
      {
        title: "وسم الشركات الناشئة",
        text: "مرافقة للتسجيل في startup.dz ومسارات وسم المشاريع المبتكرة.",
      },
    ],
    momentum: {
      eyebrow: "زخم مؤسساتي",
      title: "من أول وسم إلى اعتراف وطني.",
      text: "حظيت الحاضنة باعتراف وطني بفضل نتائجها في إنشاء الشركات الناشئة وإيداع البراءات.",
    },
    timeline: [
      {
        year: "2018",
        title: "البداية",
        text: "ظهر تصور الحاضنة خلال الجامعة الخريفية بجامعة محمد بوضياف.",
      },
      {
        year: "2019",
        title: "القرار الوزاري 182",
        text: "تم إنشاء حاضنة أعمال جامعة المسيلة رسميا في 27 ماي 2019.",
      },
      {
        year: "2021",
        title: "وسم وطني",
        text: "أصبحت المسيلة أول حاضنة جامعية في القطاع تحصل على الوسم الرسمي.",
      },
    ],
    disciplines: {
      eyebrow: "مفتوحة لكل التخصصات",
      title: "الابتكار لا ينتمي إلى كلية واحدة.",
      text: "نشاط القرار 1275 في المسيلة يشمل العلوم، التكنولوجيا، الاقتصاد، الإعلام الآلي، القانون، والعلوم الاجتماعية.",
    },
    faculties: [
      "العلوم",
      "التكنولوجيا",
      "الرياضيات والإعلام الآلي",
      "الاقتصاد والتسيير",
      "الحقوق والعلوم السياسية",
      "العلوم الإنسانية والاجتماعية",
    ],
    cta: {
      title: "ابنِ المشروع الذي تشير إليه مذكرة تخرجك.",
      text: "قدّم إلى BISpace، مرّ بالمراجعة الإدارية، وادخل مسار المرافقة المخصص لمؤسسي جامعة المسيلة.",
      apply: "ابدأ الطلب",
      login: "دخول BISpace",
    },
  },
};

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={reveal}
      initial="visible"
      whileInView="visible"
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function GlowButton({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
}) {
  const className =
    variant === "solid"
      ? "bg-gradient-to-r from-[#00daf3] to-[#4ce346] text-[#001f24] shadow-[0_0_34px_rgba(0,218,243,0.28)] hover:scale-[1.02]"
      : "border border-[#9cf0ff]/35 bg-white/[0.035] text-white hover:border-[#4ce346]/70 hover:bg-[#4ce346]/10";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-6 text-sm font-black transition ${className}`}
    >
      {children}
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}

export default function Home() {
  const { locale } = useSitePreferences();
  const copy = homeCopy[locale];
  const stats = copy.stats;
  const pathway = copy.pathway.map((item, index) => ({
    ...item,
    icon: pathwayIcons[index],
  }));
  const facilityCards = copy.facilityCards.map((item, index) => ({
    ...item,
    ...facilityVisuals[index],
    icon: facilityIcons[index],
  }));
  const programs = copy.programCards.map((item, index) => ({
    ...item,
    icon: programIcons[index],
  }));
  const timeline = copy.timeline;
  const faculties = copy.faculties;

  return (
    <main className="min-h-screen overflow-hidden bg-[#0a192f] text-white">
      <section className="relative flex min-h-screen items-center px-5 pb-16 pt-24 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(156,240,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(156,240,255,0.06)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#00daf3]/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#071426] to-transparent" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mx-auto max-w-4xl text-center lg:mx-0 lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#9cf0ff]/25 bg-white/[0.045] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#9cf0ff] shadow-[0_0_24px_rgba(0,218,243,0.12)] backdrop-blur-xl">
                <Sparkles size={15} aria-hidden="true" />
                {copy.hero.eyebrow}
              </div>

              <h1 className="mt-7 text-5xl font-black leading-[1.04] text-white sm:text-6xl lg:text-7xl">
                {copy.hero.title}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-8 text-[#c4c6cf] sm:text-xl lg:mx-0">
                {copy.hero.subtitle}
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <GlowButton href="/apply">{copy.hero.apply}</GlowButton>
                <GlowButton href="#facilities" variant="outline">
                  {copy.hero.facilities}
                </GlowButton>
              </div>

              <div className="mt-10 grid gap-3 rounded-[2rem] border border-white/10 border-t-white/20 bg-white/[0.055] p-3 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[1.45rem] border border-white/10 bg-[#061b31]/70 px-5 py-4 text-left"
                  >
                    <div className="bg-gradient-to-r from-[#00daf3] to-[#4ce346] bg-clip-text text-3xl font-black text-transparent">
                      {stat.value}
                    </div>
                    <p className="mt-1 text-sm font-semibold leading-5 text-[#c4c6cf]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] bg-cover bg-center shadow-2xl shadow-black/40 backdrop-blur-xl"
              style={{
                backgroundImage:
                  "url('/official/msila-incubator-building-hero-upscaled.png')",
              }}
            >
              <Image
                src="/official/msila-incubator-building-hero-upscaled.png"
                alt="University of M'sila incubator building"
                fill
                priority
                unoptimized
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061b31] via-[#061b31]/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="force-dark-card rounded-3xl border border-white/10 bg-[#061b31]/78 p-5 backdrop-blur-2xl">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#00daf3] to-[#4ce346] text-[#001f24]">
                      <ShieldCheck size={24} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-black text-white">
                        {copy.hero.trustEyebrow}
                      </p>
                      <p className="text-sm leading-6 text-[#c4c6cf]">
                        {copy.hero.trustTitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#071426] px-5 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-[0.7fr_1.3fr] md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#4ce346]">
              {copy.hero.identityEyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-black text-white">
              {copy.hero.identityTitle}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-4 backdrop-blur-xl">
              <Image
                src="/logos/msila-incubator-logo.png"
                alt="University of M'sila Incubator logo"
                width={64}
                height={64}
                className="size-16 rounded-2xl bg-white object-contain p-2"
              />
              <div>
                <p className="font-black text-white">Incubateur</p>
                <p className="text-sm text-[#c4c6cf]">
                  {copy.hero.incubatorLabel}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-4 backdrop-blur-xl">
              <Image
                src="/logos/bis-logo.jpg"
                alt="BIS logo"
                width={64}
                height={64}
                className="size-16 rounded-2xl bg-white object-contain p-1"
              />
              <div>
                <p className="font-black text-white">BIS</p>
                <p className="text-sm text-[#c4c6cf]">
                  {copy.hero.logoTagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="decree-1275" className="bg-[#071426] px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#4ce346]">
              {copy.decree.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
              {copy.decree.title}
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#c4c6cf]">
              {copy.decree.text}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {pathway.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <article className="h-full rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-7 shadow-xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#9cf0ff]/35">
                    <span className="grid size-14 place-items-center rounded-2xl bg-[#00daf3]/10 text-[#9cf0ff]">
                      <Icon size={27} aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-2xl font-black text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-[#c4c6cf]">
                      {item.text}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="facilities" className="bg-[#0a192f] px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
                {copy.facilities.eyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
                {copy.facilities.title}
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-[#c4c6cf]">
              {copy.facilities.text}
            </p>
          </Reveal>

          <div className="mt-12 grid auto-rows-[330px] gap-4 md:grid-cols-3">
            {facilityCards.map((facility, index) => {
              const Icon = facility.icon;

              return (
                <Reveal
                  key={facility.title}
                  delay={index * 0.07}
                  className={facility.className}
                >
                  <article className="group relative h-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.055] shadow-xl shadow-black/25">
                    <Image
                      src={facility.image}
                      alt={facility.title}
                      fill
                      sizes={
                        facility.className
                          ? "(min-width: 768px) 66vw, 92vw"
                          : "(min-width: 768px) 33vw, 92vw"
                      }
                      className="object-cover opacity-72 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041628] via-[#041628]/55 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#061b31]/72 px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#4ce346] backdrop-blur-xl">
                        <Icon size={14} aria-hidden="true" />
                        {facility.eyebrow}
                      </span>
                      <h3 className="mt-4 text-2xl font-black text-white">
                        {facility.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-[#d4e3ff]">
                        {facility.text}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="programs" className="bg-[#071426] px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#4ce346]">
                {copy.programs.eyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
                {copy.programs.title}
              </h2>
              <p className="mt-5 text-lg leading-8 text-[#c4c6cf]">
                {copy.programs.text}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {programs.map((program) => {
                const Icon = program.icon;

                return (
                  <article
                    key={program.title}
                    className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 shadow-lg shadow-black/20 backdrop-blur-xl"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-[#4ce346]/10 text-[#4ce346]">
                      <Icon size={23} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-xl font-black text-white">
                      {program.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                      {program.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="mentorship" className="bg-[#0a192f] px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/25 backdrop-blur-2xl md:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
                  {copy.momentum.eyebrow}
                </p>
                <h2 className="mt-4 text-4xl font-black leading-tight text-white">
                  {copy.momentum.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-[#c4c6cf]">
                  {copy.momentum.text}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {timeline.map((item) => (
                  <article
                    key={item.year}
                    className="rounded-[1.4rem] border border-white/10 bg-[#061b31]/75 p-5"
                  >
                    <div className="text-3xl font-black text-[#4ce346]">
                      {item.year}
                    </div>
                    <h3 className="mt-4 text-lg font-black text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#071426] px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.92fr] lg:items-center">
          <Reveal>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#4ce346]">
              {copy.disciplines.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
              {copy.disciplines.title}
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#c4c6cf]">
              {copy.disciplines.text}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-3 sm:grid-cols-2">
              {faculties.map((faculty) => (
                <div
                  key={faculty}
                  className="flex min-h-16 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] px-4 text-sm font-bold text-[#e0e3e5]"
                >
                  <Lightbulb
                    className="shrink-0 text-[#9cf0ff]"
                    size={18}
                    aria-hidden="true"
                  />
                  {faculty}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0a192f] px-5 py-24 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-5xl text-center">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] px-6 py-12 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:px-10">
            <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-gradient-to-br from-[#00daf3] to-[#4ce346] text-[#001f24]">
              <Handshake size={30} aria-hidden="true" />
            </div>
            <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl">
              {copy.cta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#c4c6cf]">
              {copy.cta.text}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <GlowButton href="/apply">{copy.cta.apply}</GlowButton>
              <GlowButton href="/login" variant="outline">
                {copy.cta.login}
              </GlowButton>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
