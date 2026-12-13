import type { Project, Service, TeamMember } from '../types'

export const services: Service[] = [
  { number: '01', title: 'Social Media Marketing', description: 'Build a community around your brand with thoughtful content, consistent publishing and campaigns that spark conversation.', icon: 'share', accent: 'from-lime-300/20 to-emerald-400/5' },
  { number: '02', title: 'Search Engine Optimization', description: 'Get discovered by the right people. We improve your search visibility with a practical, data-led SEO strategy.', icon: 'search', accent: 'from-violet-400/20 to-indigo-400/5' },
  { number: '03', title: 'Content Marketing', description: 'Turn your expertise into useful stories, scroll-stopping creative and content that earns attention.', icon: 'pen', accent: 'from-orange-300/20 to-rose-400/5' },
  { number: '04', title: 'Email Marketing', description: 'Create meaningful customer relationships with well-timed newsletters and campaigns people want to read.', icon: 'mail', accent: 'from-sky-300/20 to-cyan-400/5' },
  { number: '05', title: 'Website Development', description: 'Give your business a fast, polished online home designed to build trust and turn visitors into customers.', icon: 'code', accent: 'from-fuchsia-300/20 to-violet-400/5' },
  { number: '06', title: 'Online Advertising', description: 'Reach your next customers with carefully planned paid campaigns, creative testing and clear reporting.', icon: 'target', accent: 'from-lime-300/20 to-amber-400/5' },
]

export const projects: Project[] = [
  { title: 'The Modern Edit', category: 'Social Media', description: 'A refreshed social identity and content system for a contemporary lifestyle brand.', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85', result: '+148% engagement' },
  { title: 'Northstar Studio', category: 'Brand Campaign', description: 'A focused launch campaign that introduced a creative studio to a wider audience.', image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=85', result: '3.2x campaign ROAS' },
  { title: 'Good Habit Co.', category: 'Web Design', description: 'A clean, conversion-focused digital storefront built around a simple customer journey.', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85', result: '+62% enquiries' },
  { title: 'Brightside Finance', category: 'Content Marketing', description: 'An approachable content direction that made complex services easier to understand.', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85', result: '+91% organic traffic' },
  { title: 'Everyday Objects', category: 'Social Media', description: 'A product storytelling series designed to turn everyday moments into brand stories.', image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1000&q=85', result: '+2.4k new followers' },
  { title: 'Cloud Nine', category: 'Brand Campaign', description: 'A coordinated creative campaign with a consistent visual voice across channels.', image: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1000&q=85', result: '2x brand reach' },
]

export const team: TeamMember[] = [
  { name: 'Ayesha Khan', role: 'Marketing Manager', bio: 'Connects business goals with clear, creative marketing plans.', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85' },
  { name: 'Hamza Ali', role: 'SEO Specialist', bio: 'Finds the search opportunities that help good businesses get found.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85' },
  { name: 'Sara Ahmed', role: 'Graphic Designer', bio: 'Turns brand ideas into thoughtful visuals people remember.', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85' },
  { name: 'Usman Raza', role: 'Social Media Manager', bio: 'Builds engaged communities with a human-first social strategy.', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85' },
  { name: 'Mina Fatima', role: 'Content Creator', bio: 'Creates useful stories and content with a distinct point of view.', image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=85' },
]

export const testimonials = [
  { quote: 'The team brought clarity to our marketing and gave our brand a much stronger online presence.', name: 'Noor Malik', role: 'Founder, The Modern Edit' },
  { quote: 'Thoughtful people, clear communication and creative work that actually supports our business goals.', name: 'Daniel Reed', role: 'Director, Northstar Studio' },
  { quote: 'Our new website and content finally feel like one connected brand. The whole process was smooth.', name: 'Hira Shah', role: 'Owner, Good Habit Co.' },
]