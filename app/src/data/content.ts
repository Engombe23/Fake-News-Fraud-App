export type ContentItem = {
  id: string;
  type: "video" | "podcast";
  title: string;
  url: string;
  topics: string[];
  quiz: {
    question: string;
    options: string[];
    answer: string;
  }[];
};

export const CONTENT_LIBRARY: ContentItem[] = [
  {
    id: "deepfakes-101",
    type: "video",
    title: "Spotting Deepfakes and Manipulated Media",
    url: "https://www.youtube.com/embed/2K2zz8sE8Cw",
    topics: ["deepfake", "manipulated-media", "visual-cues"],
    quiz: [
      {
        question: "Which cue can indicate a deepfake?",
        options: ["Perfect lip sync", "Unnatural blinking", "High resolution", "Background noise"],
        answer: "Unnatural blinking",
      },
      {
        question: "What's a safe response to suspected deepfake?",
        options: ["Share immediately", "Report and verify", "Ignore forever", "Download it"],
        answer: "Report and verify",
      },
    ],
  },
  {
    id: "phishing-red-flags",
    type: "podcast",
    title: "Phishing Red Flags and How to Respond",
    url: "https://open.spotify.com/embed/episode/3vVQ0Qk", // example placeholder
    topics: ["phishing", "scams", "email"],
    quiz: [
      {
        question: "Which is a phishing sign?",
        options: ["Generic greeting", "Correct spelling", "Official domain", "HTTPS"],
        answer: "Generic greeting",
      },
      {
        question: "What should you do with suspicious links?",
        options: ["Click to check", "Hover to preview", "Forward to friends", "Bookmark it"],
        answer: "Hover to preview",
      },
    ],
  },
  {
    id: "fact-check-basics",
    type: "video",
    title: "Fact-Checking Basics for Viral Claims",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    topics: ["fact-checking", "sources", "claims"],
    quiz: [
      {
        question: "First step when seeing a viral claim?",
        options: ["Share quickly", "Check original source", "Trust comments", "Translate it"],
        answer: "Check original source",
      },
      {
        question: "Which is a credible source?",
        options: ["Anonymous blog", "Reputable fact-checker", "Random forum", "Unknown channel"],
        answer: "Reputable fact-checker",
      },
    ],
  },
];

export function findRelatedContentByTopic(topic: string): ContentItem | undefined {
  return CONTENT_LIBRARY.find(item => item.topics.includes(topic));
}


