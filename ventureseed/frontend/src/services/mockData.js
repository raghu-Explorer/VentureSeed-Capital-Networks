/**
 * Realistic Mock Data Store for VentureSeed Crowdfunding Demo Mode
 * Note: Data is saved to localStorage to provide a fully reactive and persistent demo experience
 * without requiring the Spring Boot backend during early UI development.
 */

const STORAGE_KEYS = {
  CAMPAIGNS: 'ventureseed_demo_campaigns',
  CONTRIBUTIONS: 'ventureseed_demo_contributions',
  CURRENT_USER: 'ventureseed_demo_user',
  TOKEN: 'ventureseed_demo_token',
};

// Seed Campaigns
const INITIAL_CAMPAIGNS = [
  {
    id: 'camp-101',
    title: 'AuraPay — Voice-Authorized UPI & Micro-SaaS Settlement',
    description: 'AuraPay is an AI-driven, biometric voice-verified payment gateway built specifically for Tier-2/Tier-3 retail merchants and gig contractors across India. It eliminates point-of-sale friction, reduces fraud with acoustic biometric matching, and enables instant batch settlements in under 5 seconds with zero hidden processing surcharges.',
    category: 'Fintech',
    status: 'ACTIVE', // ACTIVE, PAUSED, CLOSED, DRAFT
    fundingGoal: 2500000, // ₹25 Lakhs
    raisedAmount: 1875000, // 75%
    backerCount: 142,
    creatorId: 'user-creator-1',
    creatorName: 'Arjun Verma',
    creatorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    creatorBio: 'Serial fintech founder, ex-Paytm Product Lead, IIT Delhi Alum.',
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80',
    startDate: '2026-09-01T00:00:00.000Z',
    endDate: '2026-11-20T23:59:59.000Z',
    tags: ['Fintech', 'UPI', 'AI Security', 'Payments'],
    featured: true,
    minContribution: 500,
    updates: [
      { id: 'up-1', title: 'Beta Trial with 50 Merchants live in Pune', date: '2026-10-15', content: 'Our pilot has crossed 12,000 voice authorizations with 99.98% accuracy.' },
      { id: 'up-2', title: 'RBI Regulatory Sandbox Approval', date: '2026-10-02', content: 'Received clearance to test the acoustic acoustic-tokenization model in cohort 6.' }
    ]
  },
  {
    id: 'camp-102',
    title: 'AgriSense — Solar IoT Soil Nutri-Scan for Farmers',
    description: 'Portable, hyper-local soil chemistry testing devices powered by solar energy and edge compute. Farmers insert the sensor to receive real-time nitrogen, phosphorus, potassium, and moisture diagnostics on a simple multilingual WhatsApp interface within 60 seconds.',
    category: 'AgriTech',
    status: 'ACTIVE',
    fundingGoal: 1500000, // ₹15 Lakhs
    raisedAmount: 1220000, // 81.3%
    backerCount: 98,
    creatorId: 'user-creator-2',
    creatorName: 'Dr. Kavita Deshmukh',
    creatorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    creatorBio: 'Agronomy Researcher, IARI New Delhi.',
    imageUrl: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&auto=format&fit=crop&q=80',
    startDate: '2026-09-10T00:00:00.000Z',
    endDate: '2026-11-30T23:59:59.000Z',
    tags: ['AgriTech', 'IoT', 'Hardware', 'Sustainability'],
    featured: true,
    minContribution: 1000,
    updates: [
      { id: 'up-3', title: 'Hardware prototype v3 passes field tests', date: '2026-10-20', content: 'Tested across 15 farms in Vidarbha with outstanding reliability.' }
    ]
  },
  {
    id: 'camp-103',
    title: 'PulseGrid — Community Micro-Storage Batteries',
    description: 'Decentralized modular lithium-iron-phosphate battery packs that allow residential housing societies and apartment blocks to store solar surplus and trade clean power peer-to-peer at dynamic discount tariffs.',
    category: 'Clean Energy',
    status: 'ACTIVE',
    fundingGoal: 4000000, // ₹40 Lakhs
    raisedAmount: 3100000, // 77.5%
    backerCount: 215,
    creatorId: 'user-creator-1',
    creatorName: 'Arjun Verma',
    creatorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    creatorBio: 'Clean-tech enthusiast & Hardware system architect.',
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&auto=format&fit=crop&q=80',
    startDate: '2026-08-15T00:00:00.000Z',
    endDate: '2026-12-15T23:59:59.000Z',
    tags: ['Energy', 'Smart Grid', 'Battery Tech', 'Green Energy'],
    featured: true,
    minContribution: 2500,
    updates: []
  },
  {
    id: 'camp-104',
    title: 'KinetiQ — Affordable Pediatric Bionic Prosthetics',
    description: '3D-printed, lightweight, modular robotic upper-limb prosthetics with tactile sensor feedback, engineered at less than 1/10th the cost of imported alternatives for growing children.',
    category: 'Healthtech',
    status: 'ACTIVE',
    fundingGoal: 2000000,
    raisedAmount: 1950000,
    backerCount: 310,
    creatorId: 'user-creator-3',
    creatorName: 'Vikram Sethi',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    creatorBio: 'Biomedical Engineer, former AIIMS consultant.',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
    startDate: '2026-08-01T00:00:00.000Z',
    endDate: '2026-11-10T23:59:59.000Z',
    tags: ['Healthtech', 'Bionics', 'Social Impact', 'Robotics'],
    featured: false,
    minContribution: 500,
    updates: []
  },
  {
    id: 'camp-105',
    title: 'CodeShala — Interactive Vernacular CS Education',
    description: 'An AI-powered gamified browser sandbox teaching full-stack coding and prompt engineering in Hindi, Tamil, Telugu, and Bengali, enabling students from non-English backgrounds to build career-ready software skills.',
    category: 'EdTech',
    status: 'ACTIVE',
    fundingGoal: 1000000,
    raisedAmount: 640000,
    backerCount: 168,
    creatorId: 'user-creator-4',
    creatorName: 'Ananya Roy',
    creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    creatorBio: 'Educator & Full Stack Engineer, TEDx Speaker.',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
    startDate: '2026-09-15T00:00:00.000Z',
    endDate: '2026-12-01T23:59:59.000Z',
    tags: ['EdTech', 'Coding', 'Vernacular', 'AI Mentor'],
    featured: false,
    minContribution: 250,
    updates: []
  },
  {
    id: 'camp-106',
    title: 'OmniDrone — Autonomous Drone Delivery for Hilly Terrains',
    description: 'Long-range electric VTOL drones equipped with thermal cold-chain storage capsules for delivering anti-venom, vaccines, and emergency blood bags across remote Himalayan valleys.',
    category: 'AI & Robotics',
    status: 'PAUSED',
    fundingGoal: 3500000,
    raisedAmount: 1400000,
    backerCount: 75,
    creatorId: 'user-creator-1',
    creatorName: 'Arjun Verma',
    creatorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    creatorBio: 'Serial fintech founder, ex-Paytm Product Lead, IIT Delhi Alum.',
    imageUrl: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&auto=format&fit=crop&q=80',
    startDate: '2026-07-01T00:00:00.000Z',
    endDate: '2026-10-31T23:59:59.000Z',
    tags: ['Drones', 'Robotics', 'Emergency', 'AI'],
    featured: false,
    minContribution: 2000,
    updates: []
  }
];

// Seed Contributions
const INITIAL_CONTRIBUTIONS = [
  {
    id: 'cnt-9001',
    transactionRef: 'TXN-VS-2026-98124',
    campaignId: 'camp-101',
    campaignTitle: 'AuraPay — Voice-Authorized UPI & Micro-SaaS Settlement',
    campaignCategory: 'Fintech',
    backerId: 'user-backer-1',
    backerName: 'Priya Sharma',
    backerEmail: 'backer@ventureseed.io',
    amount: 25000,
    currency: 'INR',
    status: 'COMPLETED',
    paymentMethod: 'UPI (Google Pay / PhonePe)',
    createdAt: '2026-10-24T14:32:00.000Z',
    rewardTier: 'Early Adopter Merchant Kit'
  },
  {
    id: 'cnt-9002',
    transactionRef: 'TXN-VS-2026-97645',
    campaignId: 'camp-102',
    campaignTitle: 'AgriSense — Solar IoT Soil Nutri-Scan for Farmers',
    campaignCategory: 'AgriTech',
    backerId: 'user-backer-1',
    backerName: 'Priya Sharma',
    backerEmail: 'backer@ventureseed.io',
    amount: 10000,
    currency: 'INR',
    status: 'COMPLETED',
    paymentMethod: 'Net Banking (HDFC Bank)',
    createdAt: '2026-10-20T11:15:00.000Z',
    rewardTier: 'Sponsor 2 Village Test Units'
  },
  {
    id: 'cnt-9003',
    transactionRef: 'TXN-VS-2026-96331',
    campaignId: 'camp-104',
    campaignTitle: 'KinetiQ — Affordable Pediatric Bionic Prosthetics',
    campaignCategory: 'Healthtech',
    backerId: 'user-backer-1',
    backerName: 'Priya Sharma',
    backerEmail: 'backer@ventureseed.io',
    amount: 15000,
    currency: 'INR',
    status: 'COMPLETED',
    paymentMethod: 'Credit Card (Razorpay Demo)',
    createdAt: '2026-10-18T09:45:00.000Z',
    rewardTier: 'Patron of Honor'
  },
  {
    id: 'cnt-9004',
    transactionRef: 'TXN-VS-2026-95002',
    campaignId: 'camp-101',
    campaignTitle: 'AuraPay — Voice-Authorized UPI & Micro-SaaS Settlement',
    campaignCategory: 'Fintech',
    backerId: 'user-backer-2',
    backerName: 'Rahul Mehra',
    backerEmail: 'rahul.m@gmail.com',
    amount: 50000,
    currency: 'INR',
    status: 'COMPLETED',
    paymentMethod: 'UPI Direct',
    createdAt: '2026-10-26T16:20:00.000Z',
    rewardTier: 'Angel Circle Backer'
  },
  {
    id: 'cnt-9005',
    transactionRef: 'TXN-VS-2026-94119',
    campaignId: 'camp-103',
    campaignTitle: 'PulseGrid — Community Micro-Storage Batteries',
    campaignCategory: 'Clean Energy',
    backerId: 'user-backer-1',
    backerName: 'Priya Sharma',
    backerEmail: 'backer@ventureseed.io',
    amount: 5000,
    currency: 'INR',
    status: 'COMPLETED',
    paymentMethod: 'Debit Card',
    createdAt: '2026-10-12T10:05:00.000Z',
    rewardTier: 'Community Supporter'
  }
];

// Helper to get or initialize data
export const getStoredCampaigns = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CAMPAIGNS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(INITIAL_CAMPAIGNS));
      return INITIAL_CAMPAIGNS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_CAMPAIGNS;
  }
};

export const saveStoredCampaigns = (campaigns) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(campaigns));
  } catch (e) {
    console.warn('Failed to persist demo campaigns to localStorage', e);
  }
};

export const getStoredContributions = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CONTRIBUTIONS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.CONTRIBUTIONS, JSON.stringify(INITIAL_CONTRIBUTIONS));
      return INITIAL_CONTRIBUTIONS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_CONTRIBUTIONS;
  }
};

export const saveStoredContributions = (contributions) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CONTRIBUTIONS, JSON.stringify(contributions));
  } catch (e) {
    console.warn('Failed to persist demo contributions to localStorage', e);
  }
};

// Demo Users for quick test login
export const DEMO_USERS = {
  creator: {
    id: 'user-creator-1',
    name: 'Arjun Verma',
    username: 'arjun_verma',
    email: 'creator@ventureseed.io',
    role: 'CREATOR',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    title: 'Fintech Founder & Systems Architect',
    bio: 'Passionate about democratizing capital across Bharat.',
    location: 'Bengaluru, India',
    joinedDate: 'January 2026'
  },
  backer: {
    id: 'user-backer-1',
    name: 'Priya Sharma',
    username: 'priya_sharma',
    email: 'backer@ventureseed.io',
    role: 'BACKER',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    title: 'Angel Investor & Tech Enthusiast',
    bio: 'Supporting breakthrough Indian startups shaping our future.',
    location: 'Mumbai, India',
    joinedDate: 'March 2026'
  }
};
