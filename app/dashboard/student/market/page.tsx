"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  CheckCircle2,
  Clock3,
  Filter,
  GraduationCap,
  Handshake,
  MapPin,
  MessageCircle,
  Plus,
  Search,
  Send,
  Sparkles,
  Star,
  UserPlus,
  Users,
} from "lucide-react";

type StudentProfile = {
  id: string;
  name: string;
  faculty: string;
  year: string;
  idea: string;
  lookingFor: string[];
  skills: string[];
  availability: string;
  status: string;
  location: string;
  match: number;
  gradient: string;
};

const students: StudentProfile[] = [
  {
    id: "amina",
    name: "Amina B.",
    faculty: "Biology & Agronomy",
    year: "Master 2",
    idea: "BioLab testing for plant-based antimicrobial packaging.",
    lookingFor: ["Business", "Branding"],
    skills: ["Lab research", "Biotech", "Pitching"],
    availability: "4 hrs / week",
    status: "Open to co-founders",
    location: "BioLab Track",
    match: 96,
    gradient: "from-[#00daf3] to-[#4ce346]",
  },
  {
    id: "younes",
    name: "Younes R.",
    faculty: "Technology",
    year: "Engineer",
    idea: "IoT sensor kit for smart irrigation and FabLab prototyping.",
    lookingFor: ["Hardware", "Finance"],
    skills: ["Embedded systems", "3D printing", "CAD"],
    availability: "Weekends",
    status: "Building MVP",
    location: "FabLab Track",
    match: 91,
    gradient: "from-[#9cf0ff] to-[#00daf3]",
  },
  {
    id: "sara",
    name: "Sara M.",
    faculty: "Economics & Management",
    year: "Licence 3",
    idea: "Market-entry strategy for student-led circular economy startups.",
    lookingFor: ["Developer", "Designer"],
    skills: ["Business model", "Market research", "Sales"],
    availability: "6 hrs / week",
    status: "Seeking team",
    location: "Mentorship Track",
    match: 88,
    gradient: "from-[#4ce346] to-[#bdf4ff]",
  },
  {
    id: "ilyes",
    name: "Ilyes K.",
    faculty: "Mathematics & Informatics",
    year: "Master 1",
    idea: "AI assistant for Decree 1275 document preparation and review.",
    lookingFor: ["Legal", "Marketing"],
    skills: ["Next.js", "AI workflows", "Databases"],
    availability: "Remote friendly",
    status: "Ready to join",
    location: "Software Track",
    match: 84,
    gradient: "from-[#00daf3] to-[#7dd3fc]",
  },
  {
    id: "nadia",
    name: "Nadia H.",
    faculty: "Law & Political Science",
    year: "Master 2",
    idea: "Patent-readiness clinic for student founders filing with INAPI.",
    lookingFor: ["Founder", "Designer"],
    skills: ["IP law", "Contracts", "Policy"],
    availability: "3 hrs / week",
    status: "Advising teams",
    location: "Patent Track",
    match: 79,
    gradient: "from-[#4ce346] to-[#00daf3]",
  },
  {
    id: "karim",
    name: "Karim S.",
    faculty: "Humanities & Social Sciences",
    year: "Master 1",
    idea: "Field research network for validating student startup demand.",
    lookingFor: ["Product", "Data"],
    skills: ["UX research", "Community", "Storytelling"],
    availability: "Flexible",
    status: "Open to projects",
    location: "Validation Track",
    match: 76,
    gradient: "from-[#bdf4ff] to-[#4ce346]",
  },
];

const marketFilters = ["All", "FabLab", "BioLab", "Software", "Business", "Patent"];

const teamOpportunities = [
  {
    title: "Smart Agriculture MVP",
    roles: "Needs biotech tester and pitch lead",
    members: "2 / 4 members",
  },
  {
    title: "INAPI Patent Sprint",
    roles: "Needs legal researcher and designer",
    members: "3 / 5 members",
  },
  {
    title: "Campus Delivery Platform",
    roles: "Needs mobile developer and operations lead",
    members: "1 / 4 members",
  },
];

const mockMessages = [
  {
    sender: "student",
    content: "Hi, I saw your startup idea. Are you still looking for a business co-founder?",
  },
  {
    sender: "peer",
    content: "Yes. I need help with market sizing before the professor review.",
  },
  {
    sender: "student",
    content: "Great. Let us create a team room and schedule a BISpace review.",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .replace(".", "")
    .slice(0, 2)
    .toUpperCase();
}

export default function StudentMarketPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile>(students[0]);

  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return students.filter((student) => {
      const matchesFilter =
        activeFilter === "All" ||
        student.location.toLowerCase().includes(activeFilter.toLowerCase()) ||
        student.skills.some((skill) =>
          skill.toLowerCase().includes(activeFilter.toLowerCase()),
        ) ||
        student.lookingFor.some((role) =>
          role.toLowerCase().includes(activeFilter.toLowerCase()),
        );

      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          student.name,
          student.faculty,
          student.idea,
          student.status,
          student.location,
          ...student.skills,
          ...student.lookingFor,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);

  function handleMockAction(action: string, studentName?: string) {
    toast.success(action, {
      description: studentName
        ? `${studentName} will appear here once the collaboration backend is connected.`
        : "This interaction is designed for the next backend phase.",
    });
  }

  return (
    <main className="mx-auto max-w-7xl space-y-7">
      <section className="overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-6 shadow-2xl shadow-black/15 backdrop-blur-2xl sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.44fr] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              <Handshake size={15} aria-hidden="true" />
              Students Market
            </p>
            <h2 className="mt-6 max-w-3xl text-3xl font-black leading-tight text-white sm:text-5xl">
              Find co-founders, join teams, and collaborate inside BISpace.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#c4c6cf]">
              Discover student profiles by skills, faculty, Decree 1275 track,
              and collaboration intent. The current version is a high-fidelity
              dashboard design for the upcoming marketplace backend.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["128", "student profiles"],
              ["34", "open team seats"],
              ["19", "mentor-ready teams"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-xl border border-[#9cf0ff]/15 bg-[#041628]/70 p-4"
              >
                <p className="text-2xl font-black text-[#9cf0ff]">{value}</p>
                <p className="mt-1 text-xs font-black uppercase tracking-wider text-[#c4c6cf]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_0.42fr]">
        <div className="space-y-5">
          <div className="rounded-xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-2xl">
            <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
              <label className="relative block">
                <span className="sr-only">Search students</span>
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9cf0ff]"
                  size={18}
                  aria-hidden="true"
                />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search skills, faculties, projects, or roles"
                  className="h-12 w-full rounded-full border border-white/10 bg-[#041628]/80 pl-11 pr-4 text-sm font-bold text-white outline-none transition placeholder:text-[#77808f] focus:border-[#9cf0ff]/55"
                />
              </label>

              <div className="flex min-w-0 gap-2 overflow-x-auto pb-1 lg:pb-0">
                {marketFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`inline-flex h-12 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-black transition ${
                      activeFilter === filter
                        ? "border-[#4ce346]/45 bg-[#4ce346]/15 text-[#4ce346]"
                        : "border-white/10 bg-white/[0.045] text-[#c4c6cf] hover:border-[#9cf0ff]/35 hover:text-[#9cf0ff]"
                    }`}
                  >
                    <Filter size={15} aria-hidden="true" />
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredStudents.map((student, index) => (
              <motion.article
                key={student.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.25 }}
                className={`group rounded-xl border p-5 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 ${
                  selectedStudent.id === student.id
                    ? "border-[#4ce346]/45 bg-[#4ce346]/[0.08]"
                    : "border-white/10 bg-white/[0.05] hover:border-[#9cf0ff]/35"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedStudent(student)}
                    className="flex min-w-0 items-center gap-4 text-left"
                  >
                    <span
                      className={`grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${student.gradient} text-lg font-black text-[#001f24] shadow-[0_0_28px_rgba(0,218,243,0.16)]`}
                    >
                      {getInitials(student.name)}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-lg font-black text-white">
                        {student.name}
                      </span>
                      <span className="mt-1 flex items-center gap-2 text-xs font-bold text-[#c4c6cf]">
                        <GraduationCap size={14} aria-hidden="true" />
                        {student.faculty}
                      </span>
                    </span>
                  </button>

                  <span className="rounded-full border border-[#9cf0ff]/20 bg-[#00daf3]/10 px-3 py-1 text-xs font-black text-[#9cf0ff]">
                    {student.match}% match
                  </span>
                </div>

                <p className="mt-5 text-sm leading-7 text-[#c4c6cf]">
                  {student.idea}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {student.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-[#041628]/70 px-3 py-1 text-xs font-bold text-[#d4e3ff]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 grid gap-3 text-xs font-bold text-[#c4c6cf] sm:grid-cols-2">
                  <span className="flex items-center gap-2">
                    <Users size={15} className="text-[#4ce346]" aria-hidden="true" />
                    Wants {student.lookingFor.join(" + ")}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock3 size={15} className="text-[#9cf0ff]" aria-hidden="true" />
                    {student.availability}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={15} className="text-[#9cf0ff]" aria-hidden="true" />
                    {student.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#4ce346]" aria-hidden="true" />
                    {student.status}
                  </span>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleMockAction("Collaboration request drafted", student.name)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-4 text-sm font-black text-[#001f24] transition hover:scale-[1.02]"
                  >
                    <UserPlus size={16} aria-hidden="true" />
                    Team Up
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStudent(student);
                      handleMockAction("Chat preview opened", student.name);
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#9cf0ff]/30 px-4 text-sm font-black text-[#9cf0ff] transition hover:bg-[#00daf3]/10"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    Message
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <aside className="space-y-5">
          <section className="sticky top-28 rounded-xl border border-[#9cf0ff]/20 border-l-white/20 border-t-white/20 bg-white/[0.055] p-5 shadow-[0_0_45px_rgba(0,218,243,0.08)] backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
                  Collaboration panel
                </p>
                <h3 className="mt-2 text-xl font-black text-white">
                  {selectedStudent.name}
                </h3>
              </div>
              <span
                className={`grid size-12 place-items-center rounded-2xl bg-gradient-to-br ${selectedStudent.gradient} font-black text-[#001f24]`}
              >
                {getInitials(selectedStudent.name)}
              </span>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-[#041628]/70 p-4">
              <p className="text-sm leading-7 text-[#c4c6cf]">
                {selectedStudent.idea}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedStudent.lookingFor.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-[#4ce346]/25 bg-[#4ce346]/10 px-3 py-1 text-xs font-black text-[#4ce346]"
                  >
                    Needs {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {mockMessages.map((message, index) => (
                <div
                  key={`${message.sender}-${index}`}
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.sender === "student"
                      ? "ml-auto bg-gradient-to-r from-[#00daf3] to-[#4ce346] font-bold text-[#001f24]"
                      : "border border-white/10 bg-white/[0.07] text-[#d4e3ff]"
                  }`}
                >
                  {message.content}
                </div>
              ))}
            </div>

            <div className="mt-5 flex gap-2">
              <input
                value="Let us build a team room."
                readOnly
                className="h-11 min-w-0 flex-1 rounded-full border border-white/10 bg-[#041628]/80 px-4 text-sm font-bold text-[#c4c6cf] outline-none"
                aria-label="Mock collaboration message"
              />
              <button
                type="button"
                onClick={() => handleMockAction("Message queued", selectedStudent.name)}
                className="grid size-11 shrink-0 place-items-center rounded-full bg-[#9cf0ff] text-[#001f24] transition hover:scale-105"
                aria-label="Send mock message"
              >
                <Send size={17} aria-hidden="true" />
              </button>
            </div>
          </section>

          <section className="rounded-xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4ce346]">
                  Open teams
                </p>
                <h3 className="mt-2 text-xl font-black text-white">
                  Team rooms
                </h3>
              </div>
              <Sparkles className="text-[#4ce346]" size={22} aria-hidden="true" />
            </div>

            <div className="mt-5 space-y-3">
              {teamOpportunities.map((team) => (
                <article
                  key={team.title}
                  className="rounded-xl border border-white/10 bg-[#041628]/65 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-black text-white">{team.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                        {team.roles}
                      </p>
                    </div>
                    <Star className="shrink-0 text-[#4ce346]" size={18} aria-hidden="true" />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-xs font-black uppercase tracking-wider text-[#9cf0ff]">
                      {team.members}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleMockAction("Join request prepared")}
                      className="inline-flex h-9 items-center gap-2 rounded-full border border-[#9cf0ff]/25 px-3 text-xs font-black text-[#9cf0ff] hover:bg-[#00daf3]/10"
                    >
                      <Plus size={14} aria-hidden="true" />
                      Join
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}
