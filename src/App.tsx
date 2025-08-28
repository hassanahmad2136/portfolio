import React from "react";
import { motion } from "framer-motion";
import {
  Github, Mail, Phone, Globe, ExternalLink,
  ArrowRight, MapPin, Calendar, Briefcase, GraduationCap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// ---- QUICK CONFIG (personalized) -----------------------------------
const DATA = {
  name: "Hassan Ahmad",
  role: "AI & Automation Specialist",
  tagline: "Turning workflows into seamless automations and intelligent systems",
  location: "Remote — Pakistan",
  email: "hassanahmad2136@gmail.com",
  phone: "03440653633",
  social: {
    github: "https://github.com/hassanahmad2136",
    linkedin: "", // no linkedin
    website: "",
  },
  skills: [
    "Python", "No-Code", "n8n", "Zapier", "LLM Engineering", "Prompt Engineering",
    "API Integrations", "Automation", "Process Optimization"
  ],
  projects: [
    {
      title: "AI-Powered WhatsApp Commerce Assistant",
      description:
        "Integrated WhatsApp API with Python + Supabase inventory. AI detects intent (chat, product inquiry, add-to-cart, payments, categories, even voice) and responds intelligently.",
      stack: ["Python", "Supabase", "LLMs", "WhatsApp API"],
      link: "",
      repo: "",
      image: "https://images.unsplash.com/photo-1601979031483-399b2acdaf66?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "Automated YouTube → Email + LinkedIn Distribution",
      description:
        "Workflow automation: when a YouTube video is uploaded, transcribe → summarize → send email campaign → auto-post to LinkedIn.",
      stack: ["Zapier", "LLM", "YouTube API", "Mail API"],
      link: "",
      repo: "",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "E-Learning Platform Automation",
      description:
        "Zapier workflow for LearnWorlds + Paddle: on registration/payment, assign service person, auto-complete setup, escalate if user input is needed.",
      stack: ["Zapier", "Paddle API", "LearnWorlds API"],
      link: "",
      repo: "",
      image: "https://images.unsplash.com/photo-1553484771-898ed465e931?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "Communication Automation with Twilio + Slack + Eleven Labs",
      description:
        "Built workflows to forward Twilio messages to Slack, send emails, and handle AI-powered phone calls with Eleven Labs voices.",
      stack: ["Zapier", "Twilio", "Slack API", "Eleven Labs"],
      link: "",
      repo: "",
      image: "https://images.unsplash.com/photo-1581093448799-69d3a4411a35?q=80&w=1400&auto=format&fit=crop",
    },
    {
      title: "AI-Powered Lead Management in n8n",
      description:
        "Developed system to classify leads (hot/cold) with AI and route them for automated follow-up, improving conversions.",
      stack: ["n8n", "LLM", "CRM"],
      link: "",
      repo: "",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1400&auto=format&fit=crop",
    },
  ],
  experience: [
    {
      company: "Freelance",
      role: "AI & Automation Specialist",
      period: "2020 — Present",
      description:
        "Delivered freelance projects in AI, workflow automation, and integrations across n8n, Zapier, and custom Python solutions.",
    },
  ],
  education: [
    {
      school: "Independent Learning & Freelance Work",
      degree: "Practical AI & Automation Engineering",
      period: "Ongoing",
    },
  ],
};
// ---------------------------------------------------------------------------

const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-24">
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
      {children}
    </motion.div>
  </section>
);

const SocialLink = ({ href, children }) => (
  href ? (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:underline">
      {children}
    </a>
  ) : null
);

const Header = () => (
  <header className="sticky top-0 z-50 backdrop-blur bg-background/70 border-b">
    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <div className="font-bold text-lg">{DATA.name.split(" ")[0]}</div>
      <nav className="hidden md:flex items-center gap-6 text-sm">
        <a href="#projects" className="hover:underline">Projects</a>
        <a href="#skills" className="hover:underline">Skills</a>
        <a href="#experience" className="hover:underline">Experience</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </nav>
      <div className="flex items-center gap-2">
        <Button asChild variant="secondary" className="rounded-2xl">
          <a href="#contact">Hire me</a>
        </Button>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <div className="relative overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-12 gap-8 items-center">
      <div className="md:col-span-7 space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold leading-tight"
        >
          {DATA.name}
        </motion.h1>
        <p className="text-lg md:text-xl text-muted-foreground">{DATA.role}</p>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl">{DATA.tagline}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild className="rounded-2xl">
            <a href="#projects" className="inline-flex items-center gap-2">
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
          <Button variant="outline" asChild className="rounded-2xl">
            <a href={DATA.social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
              <Github className="w-4 h-4" /> GitHub
            </a>
          </Button>
        </div>
        <div className="flex flex-wrap gap-4 pt-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" /> {DATA.location}</span>
          <span className="inline-flex items-center gap-2"><Mail className="w-4 h-4" /> {DATA.email}</span>
          <span className="inline-flex items-center gap-2"><Phone className="w-4 h-4" /> {DATA.phone}</span>
        </div>
      </div>
      <div className="md:col-span-5">
        <Card className="border-dashed">
          <CardContent className="p-0">
            <img
              src="https://i.ibb.co/PGQ6njx/profile.jpg"
              alt="Hassan Ahmad"
              className="w-full h-[300px] md:h-[380px] object-cover rounded-2xl"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
);

const Projects = () => (
  <Section id="projects" title="Featured Projects">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {DATA.projects.map((p, i) => (
        <Card key={i} className="group overflow-hidden">
          <div className="relative">
            <img src={p.image} alt={p.title} className="h-44 w-full object-cover" />
          </div>
          <CardHeader>
            <CardTitle className="text-lg flex items-start justify-between gap-3">
              {p.title}
              <div className="flex items-center gap-2 text-muted-foreground">
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="hover:text-foreground" title="Live">
                    <Globe className="w-4 h-4" />
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="hover:text-foreground" title="Repo">
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </CardTitle>
            <p className="text-sm text-muted-foreground">{p.description}</p>
          </CardHeader>
          <CardContent className="pb-5">
            <div className="flex flex-wrap gap-2">
              {p.stack.map((s, j) => (
                <Badge key={j} variant="secondary" className="rounded-2xl">{s}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </Section>
);

const Skills = () => (
  <Section id="skills" title="Skills & Tools">
    <div className="flex flex-wrap gap-2">
      {DATA.skills.map((s, i) => (
        <Badge key={i} className="rounded-2xl" variant="secondary">{s}</Badge>
      ))}
    </div>
  </Section>
);

const TimelineItem = ({ icon: Icon, title, subtitle, meta }) => (
  <div className="relative pl-8">
    <div className="absolute left-0 top-1.5 w-5 h-5 rounded-full border flex items-center justify-center">
      <Icon className="w-3.5 h-3.5" />
    </div>
    <div className="space-y-1">
      <div className="font-medium">{title}</div>
      {subtitle && <div className="text-sm text-muted-foreground">{subtitle}</div>}
      {meta && <div className="text-xs text-muted-foreground">{meta}</div>}
    </div>
  </div>
);

const Experience = () => (
  <Section id="experience" title="Experience & Education">
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Briefcase className="w-5 h-5" /> Experience</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {DATA.experience.map((e, i) => (
            <TimelineItem
              key={i}
              icon={Briefcase}
              title={`${e.role} — ${e.company}`}
              subtitle={e.description}
              meta={e.period}
            />
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><GraduationCap className="w-5 h-5" /> Education</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {DATA.education.map((ed, i) => (
            <TimelineItem
              key={i}
              icon={GraduationCap}
              title={`${ed.degree}`}
              subtitle={ed.school}
              meta={ed.period}
            />
          ))}
        </CardContent>
      </Card>
    </div>
  </Section>
);

const Contact = () => (
  <Section id="contact" title="Let's work together">
    <div className="grid md:grid-cols-5 gap-6">
      <Card className="md:col-span-3">
        <CardHeader>
          <CardTitle>Send a message</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
            <div className="grid md:grid-cols-2 gap-3">
              <Input placeholder="Your name" required />
              <Input type="email" placeholder="Your email" required />
            </div>
            <Input placeholder="Subject" />
            <Textarea placeholder="Tell me about your project…" rows={5} />
            <div className="flex items-center justify-between">
              <div className="text-xs text-muted-foreground">
                Or email me at <span className="font-medium">{DATA.email}</span>
              </div>
              <Button className="rounded-2xl">Send</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="md:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <SocialLink href={`mailto:${DATA.email}`}>
              <Mail className="w-4 h-4" /> {DATA.email}
            </SocialLink>
            <SocialLink href={DATA.social.github}>
              <Github className="w-4 h-4" /> GitHub
            </SocialLink>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Availability</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Open to freelance & full-time</div>
            <div className="mt-2">Timezone: Asia/Karachi (UTC+5)</div>
            <div className="mt-2">Available anytime, responses within 24h</div>
          </CardContent>
        </Card>
      </div>
    </div>
  </Section>
);

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-6xl mx-auto px-4 space-y-16 md:space-y-24 py-10">
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-muted-foreground flex items-center justify-between">
          <div>© {new Date().getFullYear()} {DATA.name}. All rights reserved.</div>
          <a className="inline-flex items-center gap-2 hover:underline" href="#projects">
            Back to top <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
