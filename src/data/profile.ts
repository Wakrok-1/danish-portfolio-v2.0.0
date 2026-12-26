/** Everything the landing page says about me. Edit the text here only. */
export const profile = {
  firstName: "Danish",
  lastName: "Raimi",
  fullName: "Mohamad Danish Raimi",
  status: "Player 1, ready",
  roles: ["Software Engineer", "Full Stack & AI", "ML Engineer"],
  tagline:
    "I build real solutions and real apps for real people. Let’s embark on the adventure!",
  facts: [
    { label: "Now", value: "Software Engineer, Lingkail" },
    {
      label: "Work",
      value: "End-to-end software development, end-to-end machine learning, freelance",
    },
    { label: "Based in", value: "Penang. Willing to relocate." },
    { label: "Open to", value: "Software Engineer, AI Engineer and ML Engineer roles" },
  ],
};

/**
 * Path of the CV inside /public, for example "/danish-raimi-cv.pdf".
 * While it is null, no CV button is shown, so visitors never hit a 404.
 */
export const cvUrl: string | null = "/danish-raimi-cv.pdf";
