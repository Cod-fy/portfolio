import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Docker } from "@/components/ui/svgs/docker";

export const DATA = {
  name: "Abdulrahman Zaghloul",
  initials: "AZ",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Cairo, Egypt",
  locationLink: "https://www.google.com/maps/place/cairo",
  description:
    "Full-Stack Developer. I build CRM, ERP, booking and e-commerce applications with Laravel, React and TypeScript.",
  summary:
    "I turn business workflows into web applications that teams use every day. My work covers admin dashboards, lead management, multi-country storefronts and payment integrations (Tabby, Tamara, Geidea, MyFatoorah). I take a feature through the whole life cycle: requirements, data and interface design, tested increments, deployment and follow-up fixes.",
  avatarUrl: "",
  skills: [
    { name: "PHP", icon: null },
    { name: "Laravel", icon: null },
    { name: "Livewire", icon: null },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "Vue.js", icon: null },
    { name: "Inertia.js", icon: null },
    { name: "Tailwind CSS", icon: null },
    { name: "MySQL", icon: null },
    { name: "PostgreSQL", icon: null },
    { name: "Rust", icon: null },
    { name: "React Native", icon: null },
    { name: "Redis", icon: null },
    { name: "Docker", icon: Docker },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "abdu8mo@gmail.com",
    social: {
      GitHub: { name: "GitHub", url: "https://github.com/ENGAbderahmanZaghloul", icon: Icons.github, navbar: true },
      LinkedIn: { name: "LinkedIn", url: "https://www.linkedin.com/in/abdulrahmanzaghloul7/", icon: Icons.linkedin, navbar: true },
      email: { name: "Send Email", url: "mailto:abdu8mo@gmail.com", icon: Icons.email, navbar: true },
    },
  },
  work: [
    {
      company: "Prameg", href: "#work", badges: [], location: "Remote", title: "Full-Stack Developer",
      logoUrl: "", start: "July 2025", end: "Present",
      description: "Frontend and backend work on booking, education services and CRM / e-commerce platforms: administration dashboards, reusable components, APIs, lead workflows and reporting.",
    },
    {
      company: "Codify (independent work)", href: "#work", badges: [], location: "Cairo", title: "Full-Stack Developer",
      logoUrl: "", start: "December 2025", end: "Present",
      description: "Payment integrations, an academy management system, contracting-company ERP features, client websites with private CRM dashboards and a Next.js store frontend.",
    },
    {
      company: "Techno-media and Freelance", href: "#work", badges: [], location: "Egypt", title: "Frontend Developer",
      logoUrl: "", start: "March 2024", end: "July 2025",
      description: "Responsive React and Next.js interfaces for company, store and content websites.",
    },
  ],
  education: [
    { school: "Higher Institute of Engineering and Technology, El Minya", href: "#education", degree: "Bachelor of Engineering (Graduated)", logoUrl: "", start: "2021", end: "2026" },
  ],
  projects: [
    {
      title: "Muhbara", href: "https://muhbara.com/", dates: "Built at Prameg", active: true,
      description: "Multi-country CRM and e-commerce platform: lead capture, automatic assignment, KPI dashboards and country-specific storefronts.",
      technologies: ["Laravel","Livewire","Tailwind CSS"],
      links: [{ type: "Website", href: "https://muhbara.com/", icon: <Icons.globe className="size-3" /> }],
      image: "", video: "",
    },
    {
      title: "SBC IELTS Booking", href: "https://ielts.sbc.edu.sa/", dates: "Team project at Prameg", active: true,
      description: "Exam booking platform. I worked on the interface, administration dashboard logic and backend data flow.",
      technologies: ["Dashboard","Booking","Frontend"],
      links: [{ type: "Website", href: "https://ielts.sbc.edu.sa/", icon: <Icons.globe className="size-3" /> }],
      image: "", video: "",
    },
    {
      title: "Lurk Smart Home Platform", href: "#contact", dates: "Team project", active: true,
      description: "Live voice control on iOS and Android, approval step for sensitive actions, local network control, order and shipment tracking.",
      technologies: ["Rust","React Native","React","PostgreSQL"],
      links: [],
      image: "", video: "",
    },
    {
      title: "Smart Home Hub Firmware", href: "#contact", dates: "Private project", active: true,
      description: "Device identity, owner-approved firmware updates, safe mode, pluggable device drivers, fleet cloud with staged rollouts and revocation.",
      technologies: ["C","ESP32","Python"],
      links: [],
      image: "", video: "",
    },
    {
      title: "Contracting ERP", href: "#contact", dates: "Team project, private", active: true,
      description: "Quotations, purchase orders, projects, accounts, progress claims, company letters and supplier price lists in EGP and USD.",
      technologies: ["Laravel","Inertia.js","React"],
      links: [],
      image: "", video: "",
    },
    {
      title: "Commerce and Distributor Platform", href: "#contact", dates: "Private project", active: true,
      description: "Storefront, product catalogue, inventory, pricing, orders, B2B portals and tracking of the distributor behind each sale.",
      technologies: ["Laravel","Inertia.js","React"],
      links: [],
      image: "", video: "",
    },
    {
      title: "Distribution Business Website", href: "#contact", dates: "Team project, private", active: true,
      description: "Arabic and English pages, blog with translation, lead and investor forms, staff roles, marketing analytics and WhatsApp messages.",
      technologies: ["Laravel","React","TypeScript"],
      links: [],
      image: "", video: "",
    },
    {
      title: "Academy Management System", href: "#contact", dates: "Private project", active: true,
      description: "Students, enrollment, expense approvals, payments and financial reports in Arabic and English.",
      technologies: ["Laravel","Livewire","MySQL"],
      links: [],
      image: "", video: "",
    },
    {
      title: "Installment Checkout", href: "#contact", dates: "Client work", active: true,
      description: "Tabby payments with webhook verification, resumable checkout and follow-up of pending leads.",
      technologies: ["Laravel","Tabby","Webhooks"],
      links: [],
      image: "", video: "",
    },
    {
      title: "Fluency", href: "https://fluency.live/", dates: "Team project at Prameg", active: true,
      description: "Responsive, component-based interface for a learning platform.",
      technologies: ["Tailwind CSS","Frontend"],
      links: [{ type: "Website", href: "https://fluency.live/", icon: <Icons.globe className="size-3" /> }],
      image: "", video: "",
    },
  ],
} as const;
