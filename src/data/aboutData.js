import { Shield, Scale, Users, Award } from 'lucide-react';

export const aboutData = {
  description: `For over four decades, Sterling & Associates has stood at the forefront of legal innovation, providing unparalleled counsel to corporations, institutions, and individuals navigating complex legal landscapes.`,
  
  mission: `Our commitment to excellence, integrity, and client success has earned us recognition as one of the nation's premier law firms, with a track record of landmark victories and transformative deals.`,
  
  stats: [
    { value: '500+', label: 'Cases Won' },
    { value: '40+', label: 'Years Experience' },
    { value: '95%', label: 'Success Rate' },
    { value: '250+', label: 'Corporate Clients' }
  ],
  
  values: [
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Unwavering commitment to ethical practice and transparency'
    },
    {
      icon: Scale,
      title: 'Justice',
      description: 'Dedicated to achieving fair and equitable outcomes'
    },
    {
      icon: Users,
      title: 'Client Focus',
      description: 'Your success is our primary objective'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Pursuing the highest standards in legal practice'
    }
  ],
  
  awards: [
    { 
      name: 'Best Law Firms', 
      year: '2024', 
      logo: 'https://via.placeholder.com/120x60/1a2332/D4AF37?text=Best+Law'
    },
    { 
      name: 'Legal 500', 
      year: '2024', 
      logo: 'https://via.placeholder.com/120x60/1a2332/D4AF37?text=Legal+500'
    },
    { 
      name: 'Chambers USA', 
      year: '2024', 
      logo: 'https://via.placeholder.com/120x60/1a2332/D4AF37?text=Chambers'
    },
    { 
      name: 'Super Lawyers', 
      year: '2024', 
      logo: 'https://via.placeholder.com/120x60/1a2332/D4AF37?text=Super+Lawyers'
    }
  ],
  
  history: {
    founded: 1980,
    founder: 'William Sterling',
    milestones: [
      { year: 1980, event: 'Firm established in Boston' },
      { year: 1995, event: 'Expanded to New York office' },
      { year: 2005, event: 'Landmark victory in Supreme Court' },
      { year: 2015, event: 'International practice launched' },
      { year: 2024, event: 'Celebrating 44 years of excellence' }
    ]
  }
};