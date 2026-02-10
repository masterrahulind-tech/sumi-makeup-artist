
import { StudioInfo, Service, PortfolioImage, Testimonial, WhyChooseItem, Course, Package } from '../types';

export const studioInfo: StudioInfo = {
  name: "Sumi Makeup Artist",
  tagline: "Professional Bridal Makeup & Beauty Services in Azamgarh",
  description: "Transforming your special moments with elegant, long-lasting, and flawless makeup artistry",
  rating: 4.7,
  reviewCount: 437,
  phone: "+91 95650 27313",
  whatsapp: "919565027313",
  email: "sumimakeupartist@gmail.com",
  address: {
    line1: "Shanti Nagar Colony, Bypass Road, Kol Pandey",
    line2: "Shanti Rd, Behind Panna Tower, Shanti Nagar",
    city: "Azamgarh",
    pincode: "276001",
    state: "Uttar Pradesh"
  },
  hours: {
    weekdays: "10:00 AM - 8:30 PM",
    sunday: "10:00 AM - 6:00 PM",
    currentStatus: "Open · Closes 8:30 PM"
  },
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57467.43697669145!2d83.15585355!3d26.06282855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39912068697b0a73%3A0xb30612c98d69f001!2sAzamgarh%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1715421234567!5m2!1sen!2sin"
};

export const services: Service[] = [
  {
    id: 1,
    title: "Bridal Makeup",
    description: "Premium HD & Airbrush bridal looks customized for your dream wedding day in Azamgarh",
    icon: "Sparkles",
    features: ["HD/Airbrush Options", "Traditional & Modern Styles", "Pre-wedding Trial Available"]
  },
  {
    id: 2,
    title: "Engagement & Reception",
    description: "Elegant and sophisticated looks tailored for your ring ceremony and grand reception",
    icon: "Heart",
    features: ["Long-lasting Finish", "Theme-based Styling", "Premium Jewelry Setting"]
  },
  {
    id: 3,
    title: "Party & Occasion",
    description: "Glamorous and trendy makeup for sangeet, mehendi, and special social events",
    icon: "PartyPopper",
    features: ["Quick Transformations", "Trendy Eye Makeup", "Affordable Packages"]
  },
  {
    id: 4,
    title: "Parlour Services",
    description: "Complete beauty and grooming services including facials, waxing, and hair treatments",
    icon: "Brush",
    features: ["Skin Rejuvenation", "Hair Spa & Styling", "Hygienic Practices"]
  },
  {
    id: 5,
    title: "Draping & Hairstyling",
    description: "Expert saree/lehenga draping and professional hairstyling to complete your look",
    icon: "Wand2",
    features: ["Traditional Draping", "Modern Hair Do's", "Hair Extensions Support"]
  },
  {
    id: 6,
    title: "Makeup Academy",
    description: "Learn professional makeup artistry from Sumi. Certified courses for beginners",
    icon: "GraduationCap",
    features: ["Hands-on Training", "Product Knowledge", "Career Guidance"]
  }
];

export const portfolioImages: PortfolioImage[] = [
  { 
    id: 1, 
    url: "https://images.unsplash.com/photo-1722181366190-82815609eb15?auto=format&fit=crop&q=80&w=800", 
    alt: "Classic Red Bridal Look Azamgarh", 
    category: "Bridal" 
  },
  { 
    id: 2, 
    url: "https://images.unsplash.com/photo-1722181366197-a033eb62c392?auto=format&fit=crop&q=80&w=800", 
    alt: "Engagement Makeup Transformation", 
    category: "Engagement" 
  },
  { 
    id: 3, 
    url: "https://images.unsplash.com/photo-1636023730877-233b9237d4ec?auto=format&fit=crop&q=80&w=800", 
    alt: "Sumi at Work", 
    category: "Behind the Scenes" 
  },
  { 
    id: 4, 
    url: "https://images.unsplash.com/photo-1578503803703-e818b8a0e00b?auto=format&fit=crop&q=80&w=800", 
    alt: "Premium Bridal Jewelry", 
    category: "Behind the Scenes" 
  },
  { 
    id: 5, 
    url: "https://images.pexels.com/photos/5732998/pexels-photo-5732998.jpeg?auto=compress&cs=tinysrgb&w=800", 
    alt: "Evening Party Makeup", 
    category: "Party Makeup" 
  },
  { 
    id: 6, 
    url: "https://images.pexels.com/photos/5065854/pexels-photo-5065854.jpeg?auto=compress&cs=tinysrgb&w=800", 
    alt: "Grand Reception Look", 
    category: "Bridal" 
  }
];

export const testimonials: Testimonial[] = [
  { id: 1, name: "Kajal Singh", rating: 5, text: "Sumi di is the best makeup artist in Azamgarh! She made me look like a queen on my wedding day. Everyone praised my makeup.", occasion: "Bridal Makeup", date: "2024-03" },
  { id: 2, name: "Anjali Maurya", rating: 5, text: "Very professional and friendly staff. The parlour services are very hygienic and effective. Highly recommended!", occasion: "Parlour Services", date: "2024-02" },
  { id: 3, name: "Suman Yadav", rating: 5, text: "The engagement makeup was so natural and glowing. It stayed for more than 12 hours without any cracks. Best experience!", occasion: "Engagement Makeup", date: "2024-04" },
];

export const whyChooseUs: WhyChooseItem[] = [
  { id: 1, icon: "Star", title: "4.7★ Google Rated", description: "Trusted by 437+ happy clients in Azamgarh" },
  { id: 2, icon: "Palette", title: "Expert Techniques", description: "Specializing in HD and long-lasting Airbrush makeup" },
  { id: 3, icon: "Shield", title: "Hygienic Setup", description: "Completely sanitized tools and premium international brands" },
  { id: 4, icon: "Award", title: "Personalized Service", description: "Looks customized to your skin type and preferences" },
  { id: 5, icon: "Users", title: "Friendly Team", description: "Comfortable and warm environment for all beauty needs" },
  { id: 6, icon: "Sparkles", title: "Quality Products", description: "Only top-tier MAC, Kryolan, and Huda Beauty products used" }
];

export const academyCourses: Course[] = [
  { id: 1, title: "Pro Bridal Masterclass", duration: "2 Months", level: "Intermediate", topics: ["Traditional Bridal", "Airbrush Techniques", "Draping"], certification: true },
  { id: 2, title: "Basic to Advanced Artistry", duration: "4 Months", level: "Beginner", topics: ["Color Theory", "Skin Prep", "Glam Looks", "Portfolio Building"], certification: true }
];

export const packages: Package[] = [
  { id: 1, name: "Bridal Classic", price: "Starting ₹15,000", features: ["Bridal HD Makeup", "Hairstyling", "Saree Draping", "Nail Paint"], popular: false },
  { id: 2, name: "Bridal Premium", price: "Starting ₹25,000", features: ["Airbrush Bridal Makeup", "Pre-bridal Facial", "Hair Extension Styling", "Mom/Sister Makeup"], popular: true },
  { id: 3, name: "Occasion Glam", price: "Starting ₹3,000", features: ["Party Makeup", "Simple Hairstyling", "Draping"], popular: false }
];

export const heroImage = "https://images.unsplash.com/photo-1641699862936-be9f49b1c38d?auto=format&fit=crop&q=80&w=1920";
export const academyImages = [
  "https://images.unsplash.com/photo-1709477542149-f4e0e21d590b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1709477542170-f11ee7d471a0?auto=format&fit=crop&q=80&w=800"
];
export const studioImage = "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&q=80&w=1200";
