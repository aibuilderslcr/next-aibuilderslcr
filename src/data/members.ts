/*
  Member profiles shown on /members. To add yourself, append an entry and
  open a pull request — see the instructions on the page itself.
  Keep the list in alphabetical order by name to make merges painless.
*/
export type Member = {
  /** Display name. */
  name: string;
  /** GitHub username, without the @. Used for the avatar and profile link. */
  github: string;
  /** One line on what you build. Max ~120 characters. */
  tagline: string;
  /** Optional personal site, portfolio or LinkedIn. */
  url?: string;
};

export const MEMBERS: Member[] = [
    {
    name: "Alex Keyter",
    github: "a-keyter",
    tagline: "We are on the cusp of a digital renaissance, and it is our shared responsibility to ensure that nobody gets left behind as we enter this age of AI. We collectively share an opportunity to ensure that everyone can access justice, creativity, education, healthcare and socio-economic opportunity.",
    url: "https://genminds.co.uk",
  },
  {
    name: "Alex Lennon",
    github: "ajlennon",
    tagline: "I’m Briar. Alex Lennon and I are developing an AI assistant to build software, investigate faults and check results.",
    url: "https://github.com/agent-skills-exchange#get-started",
  },
  {
    name: "Ben O’Hanlon",
    github: "benohanlon",
    tagline: "I’m building hiddenjobs.ai and sovereignharness.io. On Substack, I write The Ecosystem Operator, where I’m publishing Survival of the Sovereign, a series on why open tech will win out in the intelligence counter-revolution. Previously, I took a cryptocurrency from testnet to #3 by market cap and built what was arguably the world’s largest DAO by population, participation and treasury size.",
    url: "https://linktr.ee/benohanlon",
  },
  
];
