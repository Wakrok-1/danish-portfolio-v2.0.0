export const email = "danishraimi1@gmail.com";
const whatsapp = "https://wa.me/60193346326";

/** What a visitor can pick on the phone, and the first message it writes for them */
export const missions = [
  {
    id: "job",
    label: "A job",
    subject: "A role for you",
    message: "Hi Danish, I saw your portfolio. We have a role that could fit you. Do you have time for a chat?",
    reply: "That is the best kind. How do you want to send it?",
  },
  {
    id: "project",
    label: "A project",
    subject: "A project for you",
    message: "Hi Danish, I saw your portfolio. I have a project in mind and would like your help with it.",
    reply: "I am listening. How do you want to send it?",
  },
  {
    id: "hi",
    label: "Just saying hi",
    subject: "Hi from your portfolio",
    message: "Hi Danish, I walked through your whole portfolio. Just wanted to say hi!",
    reply: "Side quests count too. How do you want to send it?",
  },
];
export type Mission = (typeof missions)[number];

export const whatsappLink = (m: Mission) => `${whatsapp}?text=${encodeURIComponent(m.message)}`;
export const emailLink = (m: Mission) => `mailto:${email}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.message)}`;
