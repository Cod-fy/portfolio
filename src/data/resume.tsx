import me from "../../public/me.png";
import muhbaraShot from "../../public/projects/muhbara.jpg";
import ieltsShot from "../../public/projects/ielts.jpg";
import fluencyShot from "../../public/projects/fluency.jpg";
import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Docker } from "@/components/ui/svgs/docker";
import { Postgresql } from "@/components/ui/svgs/postgresql";

export const DATA = {
  name: "Abdulrahman Zaghloul",
  initials: "AZ",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Cairo, Egypt",
  locationLink: "https://www.google.com/maps/place/cairo",
  description:
    "Junior Full-Stack Developer, building web applications since March 2024. CRM, ERP, booking and e-commerce with Laravel, React and TypeScript.",
  summary:
    "I turn business workflows into web applications that teams use every day. My work covers admin dashboards, lead management, multi-country storefronts and payment integrations (Tabby, Tamara, Geidea, MyFatoorah). I take a feature through the whole life cycle: requirements, data and interface design, tested increments, deployment and follow-up fixes.",
  avatarUrl: me.src,
  skillGroups: [
    {
      name: "Backend",
      skills: [
        { name: "PHP", icon: null },
        { name: "Laravel", icon: null },
        { name: "Livewire", icon: null },
        { name: "Rust", icon: null },
      ],
    },
    {
      name: "Frontend and mobile",
      skills: [
        { name: "React", icon: ReactLight },
        { name: "Next.js", icon: NextjsIconDark },
        { name: "TypeScript", icon: Typescript },
        { name: "Vue.js", icon: null },
        { name: "Inertia.js", icon: null },
        { name: "Tailwind CSS", icon: null },
        { name: "React Native", icon: null },
      ],
    },
    {
      name: "Data and infrastructure",
      skills: [
        { name: "MySQL", icon: null },
        { name: "PostgreSQL", icon: Postgresql },
        { name: "Redis", icon: null },
        { name: "Docker", icon: Docker },
      ],
    },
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
      description: "Own Muhbara, a multi-country CRM and e-commerce platform, end to end. Lead frontend implementation on SBC IELTS Booking and contribute to its backend, including the admin dashboard.",
    },
    {
      company: "Codify (independent work)", href: "#work", badges: [], location: "Cairo", title: "Full-Stack Developer",
      logoUrl: "", start: "December 2025", end: "Present",
      description: "Tabby installment payments with webhook verification, an academy management system in Arabic and English, and client websites with private CRM dashboards.",
    },
    {
      company: "Techno-media and Freelance", href: "#work", badges: [], location: "Egypt", title: "Frontend Developer",
      logoUrl: "", start: "March 2024", end: "July 2025",
      description: "Responsive React and Next.js interfaces for company, store and content websites, including a Next.js e-commerce frontend.",
    },
  ],
  education: [
    { school: "Higher Institute of Engineering and Technology, El Minya", href: "#education", degree: "Bachelor of Engineering (Graduated)", logoUrl: "", start: "2021", end: "2026" },
  ],
  projects: [
    {
      title: "Muhbara", href: "https://muhbara.com/", dates: "Owned end to end at Prameg", active: true,
      description: "Multi-country CRM and e-commerce platform: lead capture, automatic assignment, KPI dashboards and six country storefronts.",
      technologies: ["Laravel","Livewire","Tailwind CSS"],
      links: [{ type: "Website", href: "https://muhbara.com/", icon: <Icons.globe className="size-3" /> }],
      art: "crm",
      image: muhbaraShot.src,
    },
    {
      title: "SBC IELTS Booking", href: "https://ielts.sbc.edu.sa/", dates: "Team project at Prameg", active: true,
      description: "Exam booking platform. I worked on the interface, administration dashboard logic and backend data flow.",
      technologies: ["Dashboard","Booking","Frontend"],
      links: [{ type: "Website", href: "https://ielts.sbc.edu.sa/", icon: <Icons.globe className="size-3" /> }],
      art: "exam",
      image: ieltsShot.src,
    },
    {
      title: "Lurk Smart Home Platform", dates: "Team project", active: true,
      description: "Voice control in the iOS and Android app, approval step for sensitive actions, local network control, order and shipment tracking.",
      technologies: ["Rust","React Native","React","PostgreSQL"],
      links: [],
      art: "smartHome",
    },
    {
      title: "Smart Home Hub Firmware", dates: "Private project", active: true,
      description: "Device identity, owner-approved firmware updates, safe mode, pluggable device drivers, fleet cloud with staged rollouts and revocation.",
      technologies: ["C","ESP32","Python"],
      links: [],
      art: "firmware",
    },
    {
      title: "Contracting ERP", dates: "Team project, private", active: true,
      description: "Quotations, purchase orders, projects, accounts, progress claims, company letters and supplier price lists in EGP and USD.",
      technologies: ["Laravel","Inertia.js","React"],
      links: [],
      art: "erp",
    },
    {
      title: "Commerce and Distributor Platform", dates: "Private project", active: true,
      description: "Storefront, product catalogue, inventory, pricing, orders, B2B portals and tracking of the distributor behind each sale.",
      technologies: ["Laravel","React"],
      links: [],
      art: "commerce",
    },
    {
      title: "Distribution Business Website", dates: "Team project, private", active: true,
      description: "Arabic and English pages, blog with translation, lead and investor forms, staff roles, marketing analytics and WhatsApp messages.",
      technologies: ["Laravel","React","TypeScript"],
      links: [],
      art: "distributionSite",
    },
    {
      title: "Academy Management System", dates: "Private project", active: true,
      description: "Students, enrollment, expense approvals, payments and financial reports in Arabic and English.",
      technologies: ["Laravel","Livewire","MySQL"],
      links: [],
      art: "academy",
    },
    {
      title: "Installment Checkout", dates: "Client work", active: true,
      description: "Tabby payments with webhook verification, resumable checkout and follow-up of pending leads.",
      technologies: ["Laravel","Tabby","Webhooks"],
      links: [],
      art: "checkout",
    },
    {
      title: "Fluency", href: "https://fluency.live/", dates: "Team project at Prameg", active: true,
      description: "Responsive, component-based interface for a learning platform.",
      technologies: ["Tailwind CSS","Frontend"],
      links: [{ type: "Website", href: "https://fluency.live/", icon: <Icons.globe className="size-3" /> }],
      art: "learning",
      image: fluencyShot.src,
    },
  ],
} as const;
