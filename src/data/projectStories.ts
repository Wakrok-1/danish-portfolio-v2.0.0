/** The small working things on the map. Every kind has its own component in features/projects/story/demos. */
export type Demo =
  | { kind: "talk"; lines: { me?: boolean; text: string }[] }
  | { kind: "picture" }
  | { kind: "compare"; rows: { from: string; text: string }[]; note: string } // *stars* mark the difference
  | { kind: "frames" }
  | { kind: "bars"; title: string; bars: { name: string; value: number }[]; note: string }
  | { kind: "flow"; steps: { name: string; does: string }[] }
  | { kind: "fixes"; fixes: { broke: string; fixed: string }[] }
  | { kind: "ticks"; items: string[] };

export interface StoryStep {
  /** Short name on the buttons */
  label: string;
  title: string;
  text: string;
  demo: Demo;
}

/** How each project came to be, step by step. The key is the project id. */
export const projectStories: Record<string, StoryStep[]> = {
  interviewiq: [
    {
      label: "The pain",
      title: "Practising alone tells you nothing",
      text: "You can rehearse in front of a mirror. But nobody tells you that you missed the question, repeated a word, or looked away.",
      demo: { kind: "talk", lines: [{ text: "Tell me about a hard problem you solved." }, { me: true, text: "So, there was this, this project where I, uh..." }, { me: true, text: "Was that any good?" }] },
    },
    {
      label: "The idea",
      title: "Let the browser be the interviewer",
      text: "It asks the question, listens, watches through the camera, and gives feedback right after your answer. Nothing to install.",
      demo: { kind: "picture" },
    },
    {
      label: "How it works",
      title: "Two ears instead of one",
      text: "Live captions must be fast. Scoring must be exact. So the Web Speech API shows your words while you talk, and Whisper writes the exact version after you stop.",
      demo: {
        kind: "compare",
        rows: [{ from: "Live", text: "so I lead a team of four" }, { from: "Whisper", text: "so *I, I led* a team of four" }],
        note: "The difference between the two, plus the timing of each word, reveals a stutter.",
      },
    },
    {
      label: "The hard part",
      title: "A blink is not looking away",
      text: "The camera sees closed eyes many times a minute. Judging every single frame gave false alarms, so I look at the last 12 frames together.",
      demo: { kind: "frames" },
    },
    {
      label: "The result",
      title: "Feedback on every answer",
      text: "An AI model scores what you said and checks if it has the STAR structure. Sign in to save your own questions, and the database only ever shows them to you.",
      demo: { kind: "bars", title: "Your answer", bars: [{ name: "Relevance", value: 84 }, { name: "Grammar", value: 91 }, { name: "Fluency", value: 67 }, { name: "Eye contact", value: 78 }], note: "Example scores" },
    },
  ],
  "hr-feedback": [
    {
      label: "The pain",
      title: "You report a problem, then silence",
      text: "Many factory workers have no company login. And once a report goes in, they cannot see what happens to it.",
      demo: { kind: "talk", lines: [{ me: true, text: "My locker is broken." }, { text: "Thank you. We received your report." }, { me: true, text: "It has been a week. Is anyone looking at it?" }] },
    },
    {
      label: "The idea",
      title: "Follow a complaint like a parcel",
      text: "Report it with a photo and get a case number. No account. The same number shows every step until it is solved.",
      demo: { kind: "picture" },
    },
    {
      label: "How it works",
      title: "Four roles, one road",
      text: "Each person only sees their own part, and a case cannot skip a step. Every action is written down.",
      demo: {
        kind: "flow",
        steps: [
          { name: "Worker", does: "sends the case" },
          { name: "HR", does: "checks it, picks a vendor" },
          { name: "Vendor", does: "fixes it, sends proof" },
          { name: "Superadmin", does: "signs it off" },
          { name: "Worker", does: "gets an email: solved" },
        ],
      },
    },
    {
      label: "The hard part",
      title: "Fine on my laptop, broken in production",
      text: "The live database sits behind a connection pooler, and async code loads data differently. Both only failed after the deploy.",
      demo: {
        kind: "fixes",
        fixes: [
          { broke: "Prepared statements crash behind PgBouncer", fixed: "Moved to the session pooler on port 5432" },
          { broke: "MissingGreenlet when reading related data", fixed: "Load the relations up front with selectinload" },
        ],
      },
    },
    {
      label: "The result",
      title: "Nothing gets forgotten",
      text: "The boring parts happen by themselves, so HR can spend the time on the people behind the cases.",
      demo: { kind: "ticks", items: ["AI sorts each case and spots the urgent ones", "Translates between English and Malay", "Drafts the reply, a person sends it", "Every 30 minutes: a check for late cases and spikes"] },
    },
  ],
  iqranow: [
    {
      label: "The pain",
      title: "Nobody corrects you between lessons",
      text: "You learn Tajweed by reciting to a teacher who corrects you. On your own, you just repeat your mistakes. I know it from my own lessons as a child.",
      demo: { kind: "talk", lines: [{ me: true, text: "I recited it ten times today." }, { me: true, text: "But did I hold that sound long enough?" }, { text: "Next lesson: in five days" }] },
    },
    {
      label: "The idea",
      title: "An ear that is always there",
      text: "Recite into your phone and get Tajweed feedback straight away, as often as you like.",
      demo: { kind: "picture" },
    },
    {
      label: "How it works",
      title: "From a voice to an answer",
      text: "I built the model with TensorFlow and PyTorch. It cannot read sound directly, so the audio first becomes numbers. The Web Speech API does the speaking and the transcribing.",
      demo: {
        kind: "flow",
        steps: [
          { name: "Web Speech API", does: "speaks and transcribes" },
          { name: "librosa", does: "turns sound into features" },
          { name: "Model", does: "checks the recitation" },
          { name: "Feedback", does: "says what to improve" },
        ],
      },
    },
    {
      // GAP: the hardest part of training the model, and how well it works. Ask Danish.
      label: "The result",
      title: "Free, and open to everyone",
      text: "It is live, needs no account to try, and starts at the first letters.",
      demo: { kind: "ticks", items: ["Lessons from the alphabet up to whole surahs", "Voice commands and a screen reader mode", "Text that can be made bigger", "Runs on a phone like an app"] },
    },
  ],
  sportaddict: [
    {
      label: "The goal",
      title: "Practise the part people see",
      text: "I wanted to get better at layout, motion and clean components, without a backend to hide behind. So I made up a sports gear shop.",
      demo: { kind: "talk", lines: [{ text: "What does it do on the server?" }, { me: true, text: "Nothing. That is the point." }] },
    },
    { label: "The page", title: "One long landing page", text: "Loud type, one bright colour, and one thing to do: book a service.", demo: { kind: "picture" } },
    {
      label: "What I learned",
      title: "Motion needs a reason",
      text: "Every animation points at something. Everything is split into small React components.",
      demo: { kind: "ticks", items: ["Numbers count up when you reach them", "Sections appear as you scroll", "One panel per sport, fed from data", "Works from phone to desktop"] },
    },
  ],
  "north-sumatra": [
    {
      label: "The goal",
      title: "How far does plain HTML go?",
      text: "It is easy to reach for a framework. I wanted to know what a travel site can look like without one.",
      demo: { kind: "talk", lines: [{ text: "Which framework did you use?" }, { me: true, text: "None." }] },
    },
    { label: "The page", title: "Let the lake do the talking", text: "Full-screen photos of Lake Toba, a dark theme and a gold accent.", demo: { kind: "picture" } },
    {
      label: "How it works",
      title: "The trip is the story",
      text: "Two 4-day trips, planned day by day, and a map that shows the whole route at a glance.",
      demo: {
        kind: "flow",
        steps: [
          { name: "Medan", does: "landing and start" },
          { name: "Lake Toba", does: "about 4 hours by road" },
          { name: "Samosir", does: "by ferry" },
          { name: "Berastagi", does: "up in the cool hills" },
          { name: "Medan", does: "and home" },
        ],
      },
    },
    {
      label: "The result",
      title: "Polished, with nothing to install",
      text: "All the details people expect from a big site, written by hand.",
      demo: { kind: "ticks", items: ["Its own cursor and film grain", "A booking form", "Zero packages to keep up to date"] },
    },
  ],
};
