import { WorkExperience, CourseTraining, Education, Skill, Language } from './types';
// @ts-expect-error - Vite handles asset bundling natively
import avatarImg from './assets/images/IMG_20260218_075033_401.png';

export const personalInfo = {
  name: "Huot Theara",
  title: "Sales & Marketing Specialist",
  subTitle: "Passionate about Brand Growth & Cosmetics Industry",
  location: "Phnom Penh, Cambodia",
  phone: "+855 17 351 474",
  email: "huot.t.sm@gmail.com",
  linkedIn: "LinkedIn/Huot Theara",
  linkedInUrl: "https://www.linkedin.com/in/huot-theara-b3531b2ab", // typical LinkedIn format or placeholder
  avatar: avatarImg,
  summary: "Recent graduate with strong sales and customer engagement skills, complemented by effective communication abilities. Skilled in supporting marketing campaigns and thriving in collaborative team environments. Passionate about the cosmetics industry and eager to contribute to brand growth."
};

export const workExperiences: WorkExperience[] = [
  {
    id: "work-1",
    role: "Sales Intern",
    company: "NTL Technology",
    duration: "Oct 2023 - Dec 2023",
    bullets: [
      "Assisted customers to choose products based on needs.",
      "Demonstrated product features and completed sales.",
      "Gained customer service and product knowledge in a fast-paced environment."
    ],
    tags: ["Sales Assistance", "Product Demonstration", "Customer Service", "Product Knowledge", "Active Listening"]
  },
  {
    id: "work-2",
    role: "Project Team Member",
    company: "Friendly Startup Business",
    duration: "May 2023 - Jan 2024",
    bullets: [
      "Co-planned and ran a small startup project.",
      "Created marketing content and collected customer feedback.",
      "Managed tasks and learned basic product positioning."
    ],
    tags: ["Project Planning", "Content Creation", "Feedback Analysis", "Product Positioning", "Task Management"]
  }
];

export const coursesAndTrainings: CourseTraining[] = [
  {
    id: "course-1",
    title: "Spring Internship Program | Batch 24 & 25",
    institution: "Spring Education Centre",
    location: "Phnom Penh, Cambodia",
    duration: "Sep 2023 - Nov 2023"
  },
  {
    id: "course-2",
    title: "Spring Business Club & Competition | Batch 4",
    institution: "Spring Education Centre",
    location: "Phnom Penh, Cambodia",
    duration: "Oct 2023 - Dec 2023"
  },
  {
    id: "course-3",
    title: "Dynamic Leadership Course | Spotting Opportunities in Agriculture",
    institution: "NICC",
    location: "Supported by Child Fund Korean & KOICA",
    duration: "Sep 2025",
    bullets: [
      "Focused on market analysis and identifying sustainable business opportunities within the agricultural value chain."
    ]
  }
];

export const educationList: Education[] = [
  {
    id: "edu-1",
    degree: "First-year student pursuing a Bachelor's Degree",
    institution: "National University of Management",
    duration: "2025 - Present"
  },
  {
    id: "edu-2",
    degree: "High School Diploma (Grade C)",
    institution: "Chea Sim Samaky High School",
    duration: "2019 - 2025",
    bullets: [
      "Achieved grade C diploma in National High School Graduation Examination."
    ]
  }
];

export const skillsList: Skill[] = [
  { name: "Creating Marketing Content", level: "Advanced", category: "Marketing" },
  { name: "Supporting Digital Marketing", level: "Advanced", category: "Marketing" },
  { name: "Working on Campaigns", level: "Advanced", category: "Marketing" },
  { name: "Audience Targeting", level: "Intermediate", category: "Marketing" },
  { name: "Customer Engagement", level: "Expert", category: "Sales" },
  { name: "Product Demonstration", level: "Expert", category: "Sales" },
  { name: "Presenting Ideas", level: "Expert", category: "Communication" },
  { name: "Event Hosting", level: "Intermediate", category: "Communication" },
  { name: "Team Collaboration", level: "Expert", category: "Other" },
  { name: "Product Positioning", level: "Intermediate", category: "Other" }
];

export const languagesList: Language[] = [
  { name: "Khmer", level: "Native / Bilingual" },
  { name: "English", level: "Professional / Conversational" },
  { name: "Chinese", level: "Basic" }
];

export const awardsList: string[] = [
  "Top three award in content creation at Spring Business Club",
  "Official recognition for effective communication in professional sales role",
  "Successful support in planning and executing marketing activities during NTL Technology internship"
];

export const cosmeticsInsights = {
  title: "Why Cosmetics & Brand Growth?",
  description: "Huot has a deep-seated passion for the cosmetics and beauty industry, merging natural aesthetic sensibility with sharp sales psychology and modern digital content creation.",
  pillars: [
    {
      title: "Targeted Content Creation",
      desc: "Creating eye-catching beauty & cosmetic video scripts, graphics, and social reviews that resonate with local demographics."
    },
    {
      title: "Interactive Sales Psychology",
      desc: "Engaging directly with customers to understand their skin concerns, product preferences, and styling desires to make high-value sales."
    },
    {
      title: "Brand-Aligned Campaigns",
      desc: "Deploying creative campaign structures that elevate brand loyalty, build trust, and showcase product quality."
    }
  ]
};
