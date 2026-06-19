export interface Lead {
  id?: string;
  name: string;
  email: string;
  phone: string;
  experience: 'beginner' | 'intermediate' | 'active' | 'options';
  preferredSlot: 'morning' | 'evening';
  status: 'new' | 'contacted' | 'joined' | 'no-response';
  createdAt: string;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  achievement: string;
  content: string;
  avatar: string;
  badge: string;
  rating: number;
}

export interface CurriculumDay {
  day: number;
  title: string;
  subtitle: string;
  tags: string[];
  topics: string[];
  duration: string;
  outcome: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'fees' | 'requirements' | 'support';
}
