"use client";

import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Camera,
  FileText,
  Loader2,
  UploadCloud,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const inputClassName =
  "h-14 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10";

const acceptedFileTypes = ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png";

type ApplicationForm = {
  fullName: string;
  universityEmail: string;
  password: string;
  department: string;
  projectTitle: string;
  projectIdea: string;
};

const initialForm: ApplicationForm = {
  fullName: "",
  universityEmail: "",
  password: "",
  department: "",
  projectTitle: "",
  projectIdea: "",
};

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong while submitting your application.";
}

function getFileExtension(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (!extension) {
    throw new Error("The selected file must include a valid extension.");
  }

  return extension;
}

function isImageFile(file: File | null) {
  return Boolean(
    file &&
      (file.type.startsWith("image/") || /\.(jpe?g|png)$/i.test(file.name)),
  );
}

function isPdfFile(file: File | null) {
  return Boolean(
    file &&
      (file.type === "application/pdf" || /\.pdf$/i.test(file.name)),
  );
}

async function uploadApplicationFile(kind: string, file: File) {
  const supabase = createClient();
  const extension = getFileExtension(file);
  const filePath = `applications/${Date.now()}-${crypto.randomUUID()}-${kind}.${extension}`;

  const { data, error } = await supabase.storage
    .from("kyc-documents")
    .upload(filePath, file, {
      cacheControl: "3600",
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  return data.path;
}

export default function ApplyPage() {
  const router = useRouter();
  const [form, setForm] = useState<ApplicationForm>(initialForm);
  const [studentIdFile, setStudentIdFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateFormField(field: keyof ApplicationForm, value: string) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!studentIdFile) {
      toast.error("Student ID required", {
        description: "Please upload your official Student ID before submitting.",
      });
      return;
    }

    if (!selfieFile) {
      toast.error("Selfie verification required", {
        description: "Please upload your verification selfie before submitting.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const supabase = createClient();
      const { data: signupData, error: signupError } =
        await supabase.auth.signUp({
          email: form.universityEmail,
          password: form.password,
        });

      if (signupError) {
        throw new Error(signupError.message);
      }

      if (!signupData.user?.id) {
        throw new Error("Your account could not be created. Please try again.");
      }

      const userId = signupData.user.id;

      const { error: profileError } = await supabase.from("profiles").insert({
        id: userId,
        full_name: form.fullName,
        role: "student",
      });

      if (profileError) {
        throw new Error(profileError.message);
      }

      const studentIdPath = await uploadApplicationFile(
        "student-id",
        studentIdFile,
      );
      const selfiePath = await uploadApplicationFile("selfie", selfieFile);

      const { error } = await supabase.from("projects").insert({
        owner_id: userId,
        title: form.projectTitle,
        description: form.projectIdea,
        status: "pending_kyc",
        applicant_full_name: form.fullName,
        university_email: form.universityEmail,
        department: form.department,
        student_id_path: studentIdPath,
        selfie_path: selfiePath,
      });

      if (error) {
        throw new Error(error.message);
      }

      toast.success("Application submitted", {
        description: "Your student account and project are ready.",
      });
      router.push("/dashboard/student");
      router.refresh();
    } catch (error) {
      toast.error("Submission failed", {
        description: getErrorMessage(error),
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#061b31] px-5 py-16 text-white sm:px-8 lg:px-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(0,227,253,0.2),transparent_34%),radial-gradient(circle_at_20%_82%,rgba(76,227,70,0.09),transparent_30%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00daf3]/10 blur-[140px]" />

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-8rem)] max-w-5xl items-center justify-center">
        <div className="w-full overflow-hidden rounded-2xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] shadow-2xl shadow-black/25 backdrop-blur-2xl">
            <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
              <aside className="border-b border-white/10 bg-[#041628]/70 p-8 lg:border-b-0 lg:border-r sm:p-10">
                <Link
                  href="/"
                  className="inline-flex items-center text-2xl font-black tracking-normal text-[#b9cdf0]"
                >
                  UniIncubator
                </Link>
                <p className="mt-8 inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
                  Decree 1275 Onboarding
                </p>
                <h1 className="mt-6 text-4xl font-black leading-tight text-white">
                  Apply to{" "}
                  <span className="bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] bg-clip-text text-transparent">
                    BISpace
                  </span>
                </h1>
                <p className="mt-5 text-base leading-8 text-[#c4c6cf]">
                  Submit your student identity, faculty details, and startup
                  idea for administrator validation and incubator admission.
                </p>

                <div className="mt-10 space-y-4 text-sm text-[#c4c6cf]">
                  <div className="rounded-xl border border-white/10 bg-white/[0.045] p-4">
                    <p className="font-black text-[#9cf0ff]">KYC Review</p>
                    <p className="mt-2 leading-6">
                      Student ID and selfie uploads support the identity review
                      flow used before dashboard access.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.045] p-4">
                    <p className="font-black text-[#4ce346]">
                      Brevo Notification
                    </p>
                    <p className="mt-2 leading-6">
                      Once approved, the system will send application status
                      updates by email.
                    </p>
                  </div>
                </div>
              </aside>

              <form onSubmit={handleSubmit} className="p-6 sm:p-8 lg:p-10">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                      Full Name
                    </span>
                    <input
                      className={inputClassName}
                      required
                      value={form.fullName}
                      onChange={(event) =>
                        updateFormField("fullName", event.target.value)
                      }
                      placeholder="Amina Belkacem"
                      autoComplete="name"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                      University Email
                    </span>
                    <input
                      className={inputClassName}
                      required
                      type="email"
                      value={form.universityEmail}
                      onChange={(event) =>
                        updateFormField("universityEmail", event.target.value)
                      }
                      placeholder="name@univ-msila.dz"
                      autoComplete="email"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                      Password
                    </span>
                    <input
                      className={inputClassName}
                      required
                      type="password"
                      minLength={6}
                      value={form.password}
                      onChange={(event) =>
                        updateFormField("password", event.target.value)
                      }
                      placeholder="Create a secure password"
                      autoComplete="new-password"
                    />
                    <span className="mt-2 block text-xs font-semibold text-[#c4c6cf]/75">
                      This creates your student BISpace login account.
                    </span>
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                      Department / Faculty
                    </span>
                    <input
                      className={inputClassName}
                      required
                      value={form.department}
                      onChange={(event) =>
                        updateFormField("department", event.target.value)
                      }
                      placeholder="Computer Science / Faculty of Mathematics and Informatics"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                      Project Title
                    </span>
                    <input
                      className={inputClassName}
                      required
                      value={form.projectTitle}
                      onChange={(event) =>
                        updateFormField("projectTitle", event.target.value)
                      }
                      placeholder="Smart Incubator Workflow Platform"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                      Project Idea
                    </span>
                    <textarea
                      required
                      rows={5}
                      value={form.projectIdea}
                      onChange={(event) =>
                        updateFormField("projectIdea", event.target.value)
                      }
                      placeholder="Describe your Decree 1275 startup idea, target users, and prototype status..."
                      className="w-full resize-none rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 py-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
                    />
                  </label>
                </div>

                <div className="mt-7 grid gap-5 md:grid-cols-2">
                  <FileDropzone
                    icon={UploadCloud}
                    title="Upload Official Student ID"
                    description="PDF/JPG/PNG"
                    file={studentIdFile}
                    onFileChange={setStudentIdFile}
                  />
                  <FileDropzone
                    icon={Camera}
                    title="Identity Verification"
                    description="Upload Selfie"
                    file={selfieFile}
                    onFileChange={setSelfieFile}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-8 inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-8 text-sm font-black text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.28)] transition hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(0,218,243,0.48)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <Loader2
                      className="animate-spin"
                      size={20}
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight size={20} aria-hidden="true" />
                  )}
                  {isSubmitting ? "Submitting Application" : "Submit Application"}
                </button>
              </form>
            </div>
          </div>
      </section>
    </main>
  );
}

type FileDropzoneProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
};

function FileDropzone({
  icon: Icon,
  title,
  description,
  file,
  onFileChange,
}: FileDropzoneProps) {
  const hasImagePreview = isImageFile(file);
  const hasPdfPreview = isPdfFile(file);
  const previewUrl = useMemo(() => {
    if (!file) {
      return null;
    }

    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    onFileChange(event.target.files?.[0] ?? null);
  }

  return (
    <label className="group relative flex min-h-44 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#9cf0ff]/35 bg-[#0a243d]/55 p-6 text-center transition hover:-translate-y-1 hover:border-[#4ce346]/60 hover:bg-[#4ce346]/[0.06]">
      {hasImagePreview && previewUrl ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt={`${title} preview`}
            className="absolute inset-0 size-full object-cover"
          />
          <span className="absolute inset-0 bg-[#031322]/20 transition group-hover:bg-[#031322]/62" />
          <span className="absolute inset-x-4 bottom-4 z-10 rounded-xl border border-white/15 bg-[#031322]/70 px-4 py-3 text-left shadow-2xl backdrop-blur-xl">
            <span className="block text-xs font-black uppercase tracking-[0.16em] text-[#4ce346]">
              Image attached
            </span>
            <span className="mt-1 block truncate text-sm font-black text-white">
              {file?.name}
            </span>
          </span>
          <span className="absolute inset-0 z-20 grid place-items-center opacity-0 transition group-hover:opacity-100">
            <span className="rounded-full border border-[#9cf0ff]/35 bg-[#00daf3]/20 px-5 py-2 text-xs font-black uppercase tracking-wider text-[#e6fbff] shadow-[0_0_28px_rgba(0,218,243,0.18)] backdrop-blur-xl">
              Replace file
            </span>
          </span>
        </>
      ) : hasPdfPreview ? (
        <>
          <span className="grid size-16 place-items-center rounded-2xl border border-red-300/30 bg-red-400/10 text-red-100 shadow-[0_0_28px_rgba(248,113,113,0.12)] transition group-hover:scale-105">
            <FileText size={32} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="mt-5 text-base font-black text-white">{title}</span>
          <span className="mt-2 text-sm font-semibold text-[#c4c6cf]">
            PDF document attached
          </span>
          <span className="mt-4 max-w-full truncate rounded-full border border-red-300/20 bg-red-400/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-red-100">
            {file?.name}
          </span>
          <span className="mt-3 text-xs font-bold text-[#9cf0ff] opacity-80 transition group-hover:opacity-100">
            Click to replace
          </span>
        </>
      ) : (
        <>
          <span className="grid size-14 place-items-center rounded-2xl bg-[#00daf3]/10 text-[#9cf0ff] transition group-hover:scale-105 group-hover:text-[#4ce346]">
            <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="mt-5 text-base font-black text-white">{title}</span>
          <span className="mt-2 text-sm font-semibold text-[#c4c6cf]">
            {description}
          </span>
          <span className="mt-4 max-w-full truncate rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#9cf0ff]">
            Choose file
          </span>
        </>
      )}
      <input
        type="file"
        accept={acceptedFileTypes}
        onChange={handleFileChange}
        className="sr-only"
      />
    </label>
  );
}
