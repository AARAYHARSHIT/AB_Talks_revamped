export interface ChallengeDay {
  id: number;
  title: string;
  description: string;
  deliverable: string;
  isCompleted: boolean;
}

export interface UserProfile {
  name: string;
  handle: string;
  avatarUrl: string;
  currentStreak: number;
  overallCompletion: number;
  standing: string;
}

export const userProfile: UserProfile = {
  name: "Arjun Sharma",
  handle: "@arjun_codes",
  avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
  currentStreak: 11,
  overallCompletion: 18,
  standing: "Top 5%",
};

export const challenges: Record<number, ChallengeDay> = {
  1: {
    id: 1,
    title: "Hello World, But Make It Yours",
    description: "Build a personal introductory landing page using plain HTML and CSS. No frameworks allowed.",
    deliverable: "Deploy your site on GitHub Pages and link it.",
    isCompleted: true,
  },
  11: {
    id: 11,
    title: "The API Fetcher",
    description: "Fetch a random joke from a public API and display it beautifully.",
    deliverable: "A GitHub repo with the working code.",
    isCompleted: true,
  },
  12: {
    id: 12,
    title: "Design System Foundations",
    description: "Today's challenge is about visual consistency. Build a minimal CSS design system containing your color palette, typography scales, and basic button components. You'll reuse this for the rest of the challenges.",
    deliverable: "Submit a GitHub repository with your CSS file and a LinkedIn post sharing your design choices.",
    isCompleted: false,
  }
};

export const getChallengeByDay = (dayId: number): ChallengeDay | null => {
  return challenges[dayId] || null;
};
