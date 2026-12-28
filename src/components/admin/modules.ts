import { ENQUIRY_STATUSES, SECTION_TYPES, type SiteData } from "@/lib/site-data";
import { ICON_NAMES } from "@/components/site/Icon";

export type FieldType = "text" | "textarea" | "image" | "list" | "select" | "date" | "toggle" | "number" | "url" | "email";

export interface Field {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  options?: (data: SiteData) => string[];
}

export interface ModuleDef {
  key: string;
  label: string;
  group: string;
  icon: string;
  kind: "single" | "list";
  dataKey: keyof SiteData;
  description: string;
  fields: Field[];
  /** list modules: which fields label a row */
  titleField?: string;
  subtitleField?: string;
  imageField?: string;
  singular?: string;
}

const t = (key: string, label: string, required = false, help?: string): Field => ({ key, label, type: "text", required, ...(help ? { help } : {}) });
const ta = (key: string, label: string, required = false, help?: string): Field => ({ key, label, type: "textarea", required, ...(help ? { help } : {}) });
const im = (key: string, label: string, required = false): Field => ({ key, label, type: "image", required });
const li = (key: string, label: string): Field => ({ key, label, type: "list", help: "One item per line." });
const url = (key: string, label: string, help?: string): Field => ({ key, label, type: "url", ...(help ? { help } : {}) });

export const MODULES: ModuleDef[] = [
  {
    key: "branding", label: "Branding & Contact", group: "Academy", icon: "building", kind: "single", dataKey: "settings",
    description: "Academy name, logo and contact details shown across the website.",
    fields: [
      t("name", "Academy name", true), t("tagline", "Tagline"), t("academyType", "Academy type"),
      { key: "logoUrl", label: "Logo (leave empty to use the generic emblem)", type: "image" },
      t("phone", "Phone"), { key: "email", label: "Email", type: "email" }, ta("location", "Location / address"),
      url("mapUrl", "Map link", "Optional. Without it, the map button searches for the address."), t("officeHours", "Office hours"),
    ],
  },
  {
    key: "social", label: "Social & Floating Buttons", group: "Academy", icon: "instagram", kind: "single", dataKey: "settings",
    description: "Links for the floating Instagram, WhatsApp and Call buttons and the footer icons. Empty fields show a setup message to visitors.",
    fields: [
      url("instagram", "Instagram profile link"), t("whatsapp", "WhatsApp number", false, "With country code, for example +91 followed by the number."),
      t("callNumber", "Call button number"), url("facebook", "Facebook link"), url("youtube", "YouTube link"), url("linkedin", "LinkedIn link"),
    ],
  },
  {
    key: "footer", label: "Footer Content", group: "Academy", icon: "layers", kind: "single", dataKey: "settings",
    description: "Text shown in the website footer. The design credit line is fixed.",
    fields: [ta("footerAbout", "Footer introduction"), ta("footerNote", "Footer note / disclaimer")],
  },
  {
    key: "banners", label: "Hero Banners", group: "Homepage", icon: "image", kind: "list", dataKey: "banners", singular: "banner",
    description: "Slides in the home page banner: image, heading, text and two buttons.",
    titleField: "heading", subtitleField: "text", imageField: "image",
    fields: [
      im("image", "Banner image", true), t("alt", "Image description (alt text)", true), t("heading", "Heading", true), ta("text", "Supporting text"),
      t("cta1Label", "Button 1 label"), t("cta1Link", "Button 1 link", false, "A page such as /training, or a full web address."),
      t("cta2Label", "Button 2 label"), t("cta2Link", "Button 2 link"),
    ],
  },
  {
    key: "sections", label: "Homepage Sections", group: "Homepage", icon: "home", kind: "list", dataKey: "sections", singular: "section",
    description: "Turn home page sections on or off, reorder them and edit their headings. Type 'custom' adds a simple text section.",
    titleField: "title", subtitleField: "type",
    fields: [
      { key: "type", label: "Section type", type: "select", required: true, options: () => SECTION_TYPES },
      t("title", "Heading", true), t("subtitle", "Small label above heading"), ta("body", "Text"),
      { key: "order", label: "Position (lower numbers appear first)", type: "number", required: true },
      { key: "enabled", label: "Show on home page", type: "toggle" },
    ],
  },
  {
    key: "focus", label: "Training Pillars", group: "Homepage", icon: "award", kind: "list", dataKey: "focusAreas", singular: "pillar",
    description: "The focus areas shown on the home and training pages.",
    titleField: "title", subtitleField: "text",
    fields: [t("title", "Title", true), ta("text", "Short description"), { key: "icon", label: "Icon", type: "select", options: () => ICON_NAMES }],
  },
  {
    key: "milestones", label: "Milestones", group: "Homepage", icon: "flag", kind: "list", dataKey: "milestones", singular: "milestone",
    description: "Timeline entries on the home and about pages.", titleField: "title", subtitleField: "year",
    fields: [t("year", "Year or label", true), t("title", "Title", true), ta("text", "Description")],
  },
  {
    key: "stats", label: "Demo Statistics", group: "Homepage", icon: "activity", kind: "list", dataKey: "stats", singular: "statistic",
    description: "Optional figures on the home page. Delete them all to hide the block.", titleField: "value", subtitleField: "label",
    fields: [t("value", "Figure", true), t("label", "Label", true)],
  },
  {
    key: "about", label: "About Content", group: "About", icon: "book", kind: "single", dataKey: "about",
    description: "Introduction, vision, mission and history.",
    fields: [ta("intro", "Introduction", true), im("introImage", "Main image"), im("secondaryImage", "Second image"), ta("vision", "Vision", true), ta("mission", "Mission", true), ta("history", "History"), im("historyImage", "History image")],
  },
  {
    key: "values", label: "Core Values", group: "About", icon: "heart", kind: "list", dataKey: "values", singular: "value",
    description: "Values listed on the home and about pages.", titleField: "title", subtitleField: "text",
    fields: [t("title", "Value", true), ta("text", "Description")],
  },
  {
    key: "director", label: "Director Profile", group: "About", icon: "users", kind: "single", dataKey: "director",
    description: "Director's name, photo, quote, message and profile.",
    fields: [t("name", "Name", true), t("title", "Title"), im("photo", "Photo"), ta("quote", "Highlighted quote"), ta("message", "Message", true, "Leave an empty line between paragraphs."), ta("profile", "Profile")],
  },
  {
    key: "programs", label: "Training Programs", group: "Training & Admissions", icon: "book", kind: "list", dataKey: "programs", singular: "program",
    description: "Programs with duration, outcomes and a detail page each.", titleField: "title", subtitleField: "duration", imageField: "image",
    fields: [t("title", "Program title", true), ta("summary", "Short summary", true), ta("description", "Full description"), t("duration", "Duration", true), t("level", "Level"), im("image", "Image"), t("alt", "Image description (alt text)"), li("outcomes", "Learning outcomes"), li("modules", "Course modules")],
  },
  {
    key: "admissions", label: "Admissions Information", group: "Training & Admissions", icon: "check", kind: "single", dataKey: "admissions",
    description: "Eligibility, application steps and required documents.",
    fields: [ta("intro", "Introduction"), li("eligibility", "Eligibility"), li("process", "Application process steps"), li("documents", "Required documents")],
  },
  {
    key: "faqs", label: "Admission FAQs", group: "Training & Admissions", icon: "help", kind: "list", dataKey: "faqs", singular: "FAQ",
    description: "Questions and answers on the admissions page.", titleField: "question", subtitleField: "answer",
    fields: [t("question", "Question", true), ta("answer", "Answer", true)],
  },
  {
    key: "faculty", label: "Faculty", group: "Campus", icon: "users", kind: "list", dataKey: "faculty", singular: "faculty member",
    description: "Instructor profiles, qualifications and departments.", titleField: "name", subtitleField: "role", imageField: "photo",
    fields: [t("name", "Name", true), t("role", "Role", true), t("department", "Department"), t("qualifications", "Qualifications"), ta("bio", "Short bio"), { key: "photo", label: "Photo (optional)", type: "image" }],
  },
  {
    key: "facilities", label: "Facilities", group: "Campus", icon: "building", kind: "list", dataKey: "facilities", singular: "facility",
    description: "Campus resources with images.", titleField: "title", subtitleField: "description", imageField: "image",
    fields: [t("title", "Facility name", true), ta("description", "Description", true), im("image", "Image"), t("alt", "Image description (alt text)")],
  },
  {
    key: "events", label: "Events", group: "Campus", icon: "calendar", kind: "list", dataKey: "events", singular: "event",
    description: "Upcoming and past events. The date decides where an event appears.", titleField: "title", subtitleField: "date", imageField: "image",
    fields: [t("title", "Event title", true), { key: "date", label: "Date", type: "date", required: true }, t("time", "Time"), t("category", "Category"), t("location", "Venue"), ta("summary", "Short summary"), ta("description", "Full description"), im("image", "Image"), t("alt", "Image description (alt text)")],
  },
  {
    key: "notices", label: "News & Notices", group: "Campus", icon: "bell", kind: "list", dataKey: "notices", singular: "notice",
    description: "News items and notices with categories.", titleField: "title", subtitleField: "date",
    fields: [t("title", "Title", true), { key: "date", label: "Date", type: "date", required: true }, t("category", "Category", true), ta("summary", "Short summary"), ta("body", "Full text")],
  },
  {
    key: "galleryCategories", label: "Gallery Categories", group: "Gallery", icon: "layers", kind: "list", dataKey: "galleryCategories", singular: "category",
    description: "Filter buttons on the gallery page.", titleField: "name",
    fields: [t("name", "Category name", true)],
  },
  {
    key: "gallery", label: "Gallery Images", group: "Gallery", icon: "image", kind: "list", dataKey: "gallery", singular: "image",
    description: "Photos with captions, alt text and a category.", titleField: "caption", subtitleField: "category", imageField: "image",
    fields: [im("image", "Image", true), t("caption", "Caption", true), t("alt", "Image description (alt text)", true), { key: "category", label: "Category", type: "select", required: true, options: (d) => d.galleryCategories.map((c) => c.name) }],
  },
  {
    key: "enquiries", label: "Enquiries", group: "Inbox", icon: "inbox", kind: "list", dataKey: "enquiries", singular: "enquiry",
    description: "Admission and contact enquiries saved in this browser. They are demo records, not emails.", titleField: "name", subtitleField: "subject",
    fields: [
      { key: "type", label: "Type", type: "select", required: true, options: () => ["Admission", "Contact"] },
      t("name", "Name", true), { key: "email", label: "Email", type: "email", required: true }, t("phone", "Phone"), t("subject", "Subject / program"), ta("message", "Message", true),
      { key: "status", label: "Status", type: "select", required: true, options: () => [...ENQUIRY_STATUSES] },
      { key: "date", label: "Date received", type: "date", required: true },
    ],
  },
];

export type FormValues = Record<string, string | boolean>;

/** Returns one message per invalid field; empty when the form can be saved. */
export function validateFields(fields: Field[], values: FormValues): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const raw = values[f.key];
    const v = typeof raw === "string" ? raw.trim() : "";
    if (f.type === "toggle") continue;
    if (f.required && !v) {
      errors[f.key] = `${f.label} is required.`;
      continue;
    }
    if (!v) continue;
    if (f.type === "url" && !/^https?:\/\/\S+$/i.test(v)) errors[f.key] = "Enter a full web address starting with https://";
    if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[f.key] = "Enter a valid email address.";
    if (f.type === "number" && !Number.isFinite(Number(v))) errors[f.key] = "Enter a number.";
    if (f.type === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(v)) errors[f.key] = "Choose a date.";
  }
  return errors;
}

export function toFormValues(fields: Field[], item: Record<string, unknown>): FormValues {
  const out: FormValues = {};
  for (const f of fields) {
    const v = item[f.key];
    if (f.type === "toggle") out[f.key] = v === undefined ? true : Boolean(v);
    else if (f.type === "list") out[f.key] = Array.isArray(v) ? v.join("\n") : "";
    else out[f.key] = v === undefined || v === null ? "" : String(v);
  }
  return out;
}

export function fromFormValues(fields: Field[], values: FormValues): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    const v = values[f.key];
    if (f.type === "toggle") out[f.key] = Boolean(v);
    else if (f.type === "list") out[f.key] = String(v ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
    else if (f.type === "number") out[f.key] = Number(v);
    else out[f.key] = String(v ?? "").trim();
  }
  return out;
}
