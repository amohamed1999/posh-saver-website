// Education-specific membership data for Choose Membership section
export interface EducationMembershipTier {
  id: string;
  title: string;
  backgroundImage: string;
  price: number;
  order: number;
  slug: string;
  feeRange: string;
  creditInWallet: number;
}

// Education membership data based on Figma design
export const educationMembershipTiers: EducationMembershipTier[] = [
  {
    id: "education-tier-1",
    title: "Tier 1",
    backgroundImage: "/assets/images/membership-card-1-4df379.png",
    price: 2000,
    order: 1,
    slug: "platinum", // Maps to platinum tier
    feeRange: "For yearly fees of £15,000+",
    creditInWallet: 10000,
  },
  {
    id: "education-tier-2",
    title: "Tier 2",
    backgroundImage: "/assets/images/membership-card-2-4df379.png",
    price: 1000,
    order: 2,
    slug: "gold", // Maps to gold tier
    feeRange: "For yearly fees between £5,000 and £15,000",
    creditInWallet: 5000,
  },
  {
    id: "education-tier-3",
    title: "Tier 3",
    backgroundImage: "/assets/images/membership-card-3-4df379.png",
    price: 500,
    order: 3,
    slug: "silver", // Maps to silver tier
    feeRange: "For yearly fees between £1,500 and £5,000",
    creditInWallet: 2500,
  },
  {
    id: "education-tier-4",
    title: "Tier 4",
    backgroundImage: "/assets/images/membership-card-4-4df379.png",
    price: 200,
    order: 4,
    slug: "blue", // Maps to blue tier
    feeRange: "For yearly fees between £1,500",
    creditInWallet: 1000,
  },
];
