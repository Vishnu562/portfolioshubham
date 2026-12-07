export interface ProfileConfig {
  name: string;
  title: string;
  intro: string;
  image: string;
  initials: string;
}

export interface RadioMediaExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  summary: string;
}

export interface ActingFilmExperienceItem {
  id: string;
  category: string;
  role: string;
  project: string;
  context: string;
  summary: string;
}

export interface YouTubeVideoItem {
  id: string;
  format: "long" | "short";
  label: string;
  url: string;
  category: string;
}

export interface BrandVideoItem {
  id: string;
  brand: string;
  title: string;
  description: string;
  src: string;
  thumbnail: string;
  externalUrl: string;
}

export interface InstagramVideoConfig {
  title: string;
  src: string;
  thumbnail: string;
  externalUrl: string;
  description: string;
}

export interface RadioAudioItem {
  id: string;
  title?: string;
  station: string;
  language: string;
  src: string;
  description?: string;
}

export interface RadioVideoItem {
  id: string;
  title?: string;
  station: string;
  language: string;
  src: string;
  thumbnail?: string;
  description?: string;
}

export interface SocialLinksConfig {
  instagramUrl: string;
  linkedinUrl: string;
}

export interface ContactConfig {
  heading: string;
  phone: string;
  email: string;
  /**
   * Optional endpoint URL for delivering contact form submissions
   * (for example, a Formspree endpoint or your own backend API route).
   * Leave empty until configured — the UI will never pretend an email was sent.
   */
  formEndpoint: string;
  collaborationOptions: string[];
}

export interface PortfolioConfig {
  profile: ProfileConfig;
  experience: {
    radioAndMedia: RadioMediaExperienceItem[];
    actingAndFilm: ActingFilmExperienceItem[];
    languages: string[];
  };
  youtubeVideos: YouTubeVideoItem[];
  brandVideos: BrandVideoItem[];
  instagramVideo: InstagramVideoConfig;
  radioAudio: RadioAudioItem[];
  radioVideos: RadioVideoItem[];
  social: SocialLinksConfig;
  contact: ContactConfig;
}

export const portfolioData: PortfolioConfig = {
  profile: {
    name: "Shubham Jain",
    title: "Radio Jockey, VJ, Anchor, Content Creator, Writer, Actor",
    intro:
      "From the microphone to the camera, from storytelling to creating content that connects — I bring ideas to life across radio, digital media, entertainment, and brand storytelling.",
    image: "/images/profile.jpg",
    initials: "SJ",
  },

  experience: {
    radioAndMedia: [
      {
        id: "rm-1",
        role: "Senior Anchor",
        organization: "Bosswallah Media",
        location: "Bangalore",
        duration: "",
        summary: "Senior Anchor — Bosswallah Media, Bangalore.",
      },
      {
        id: "rm-2",
        role: "Radio Jockey",
        organization: "Radio City Rajasthan",
        location: "Rajasthan",
        duration: "18 months",
        summary: "Radio Jockey — Radio City Rajasthan, 18 months.",
      },
      {
        id: "rm-3",
        role: "Radio Jockey",
        organization: "RED FM Uttar Pradesh",
        location: "Uttar Pradesh",
        duration: "1 year",
        summary: "Radio Jockey — RED FM Uttar Pradesh, 1 year.",
      },
      {
        id: "rm-4",
        role: "Radio Jockey",
        organization: "RED FM Maharashtra",
        location: "Maharashtra",
        duration: "6 months",
        summary: "Radio Jockey — RED FM Maharashtra, 6 months.",
      },
      {
        id: "rm-5",
        role: "Professional Anchoring",
        organization: "Essel World",
        location: "Mumbai",
        duration: "",
        summary: "Professional anchoring at Essel World, Mumbai.",
      },
      {
        id: "rm-6",
        role: "Making Director",
        organization: "Zee Music",
        location: "",
        duration: "",
        summary: "Worked as Making Director for Zee Music.",
      },
    ],
    actingAndFilm: [
      {
        id: "af-1",
        category: "Television",
        role: "Acting appearance",
        project: "Dadi Amma Dadi Amma Maan Jao",
        context: "Star Plus",
        summary: 'Acting appearance in Star Plus serial "Dadi Amma Dadi Amma Maan Jao".',
      },
      {
        id: "af-2",
        category: "Film",
        role: "Acting role",
        project: "Aay Kash Ke Hum",
        context: "",
        summary: 'Acting role in "Aay Kash Ke Hum".',
      },
      {
        id: "af-3",
        category: "Direction",
        role: "Assistant Director",
        project: "Marudhar Express, Hotel Milan, and Aay Kash Ke Hum",
        context: "",
        summary: "Assistant director on Marudhar Express, Hotel Milan, and Aay Kash Ke Hum.",
      },
    ],
    languages: ["English", "Hindi", "Marathi", "Gujarati", "Rajasthani"],
  },

  youtubeVideos: [
    {
      id: "yt-long-01",
      format: "long",
      label: "Long-Form YouTube Video",
      url: "https://youtu.be/NAF3yibK9vg?si=MDqJNmqAnuy_3YlL",
      category: "YouTube Long-Form (16:9)",
    },
    {
      id: "yt-short-01",
      format: "short",
      label: "YouTube Short 1",
      url: "https://youtube.com/shorts/GrDLwAK2RgA?si=DXDRrgi-t7ANqjoU",
      category: "Short Form (9:16)",
    },
    {
      id: "yt-short-02",
      format: "short",
      label: "YouTube Short 2",
      url: "https://youtube.com/shorts/KBoxffQSKBM?si=76LpC2WMCP-EdGXO",
      category: "Short Form (9:16)",
    },
  ],

  brandVideos: [
    {
      id: "brand-01",
      brand: "Kredit.pe",
      title: "",
      description: "",
      src: "/Kredit.pe.MP4",
      thumbnail: "",
      externalUrl: "",
    },
    {
      id: "brand-02",
      brand: "Hisab.co",
      title: "",
      description: "",
      src: "/Hisab.co.MP4",
      thumbnail: "",
      externalUrl: "",
    },
    {
      id: "brand-03",
      brand: "Streetfolio",
      title: "",
      description: "",
      src: "/Streetfolio.MP4",
      thumbnail: "",
      externalUrl: "",
    },
    {
      id: "brand-04",
      brand: "Gyaan TV",
      title: "",
      description: "",
      src: "/Gyaan%20TV.MP4",
      thumbnail: "",
      externalUrl: "",
    },
    {
      id: "brand-05",
      brand: "Radiocity",
      title: "",
      description: "",
      src: "/Radiocity.MP4",
      thumbnail: "",
      externalUrl: "",
    },
    {
      id: "brand-06",
      brand: "RedFM",
      title: "",
      description: "",
      src: "/RedFM.MP4",
      thumbnail: "",
      externalUrl: "",
    },
    {
      id: "brand-07",
      brand: "Sahi 1",
      title: "",
      description: "",
      src: "/Sahi%201.MP4",
      thumbnail: "",
      externalUrl: "",
    },
    {
      id: "brand-08",
      brand: "Sahi 2",
      title: "",
      description: "",
      src: "/Sahi%202.MP4",
      thumbnail: "",
      externalUrl: "",
    },
  ],

  instagramVideo: {
    title: "Instagram Reel",
    src: "/Instagram.MP4",
    thumbnail: "",
    externalUrl: "",
    description: "",
  },

  radioAudio: [],

  radioVideos: [],

  social: {
    instagramUrl: "https://www.instagram.com/bangalore_ka_kadak_launda?hvrq=aW05aXl4aWFoczF2&utm_source=qr",
    linkedinUrl: "https://www.linkedin.com/in/rjshubham-jain-75593a1a4?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },

  contact: {
    heading: "Let's Create Something Together",
    phone: "7385110619",
    email: "Sjain5339@gmail.com",
    formEndpoint: "",
    collaborationOptions: [
      "Brand Collaboration",
      "Anchoring / Live Hosting",
      "Acting / Film & TV",
      "Content Creation",
      "Radio / Voiceover",
      "Other Inquiry",
    ],
  },
};
