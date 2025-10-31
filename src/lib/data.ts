
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type Activity = {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: 'upcoming' | 'past';
  imageId: string;
  leader: {
    name: string;
    contact: string;
    imageId: string;
  };
};

export type Volunteer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  interests: string[];
  joinedDate: string;
};

export const activities: Activity[] = [
  {
    id: '1',
    name: 'Tree Plantation Drive',
    description: 'Join us to plant over 500 saplings and contribute to a greener city. All equipment will be provided.',
    date: '2025-11-15',
    time: '09:00 AM - 12:00 PM',
    location: 'Aarey Colony, Mumbai',
    type: 'upcoming',
    imageId: 'activity-tree-plantation',
    leader: {
      name: 'Rajesh Kumar',
      contact: 'rajesh.k@example.com / +91 98765 43210',
      imageId: 'volunteer-1',
    },
  },
  {
    id: '2',
    name: 'Beach Cleaning Campaign',
    description: 'Help us clean up Juhu Beach and protect marine life. Gloves, bags, and refreshments will be available.',
    date: '2025-11-15',
    time: '08:00 AM - 11:00 AM',
    location: 'Juhu Beach, Mumbai',
    type: 'upcoming',
    imageId: 'activity-beach-cleaning',
    leader: {
      name: 'Priya Sharma',
      contact: 'priya.s@example.com / +91 87654 32109',
      imageId: 'volunteer-2',
    },
  },
  {
    id: '3',
    name: 'Waste Segregation Workshop',
    description: 'An interactive workshop on how to segregate waste effectively at home and contribute to recycling efforts.',
    date: '2025-11-15',
    time: '03:00 PM - 05:00 PM',
    location: 'Community Hall, Bandra',
    type: 'upcoming',
    imageId: 'activity-waste-segregation',
    leader: {
      name: 'Rajesh Kumar',
      contact: 'rajesh.k@example.com / +91 98765 43210',
      imageId: 'volunteer-1',
    },
  },
  {
    id: '4',
    name: 'E-Waste Collection Day',
    description: 'Dispose of your old electronics responsibly. We are setting up collection points across the city.',
    date: '2025-07-15',
    time: '10:00 AM - 04:00 PM',
    location: 'Various Locations in Mumbai',
    type: 'past',
    imageId: 'activity-ewaste-management',
    leader: {
      name: 'Priya Sharma',
      contact: 'priya.s@example.com / +91 87654 32109',
      imageId: 'volunteer-2',
    },
  },
  {
    id: '5',
    name: 'Environmental Awareness Camp',
    description: 'A fun and educational camp for all ages focusing on climate change and sustainable living.',
    date: '2025-08-15',
    time: '11:00 AM - 03:00 PM',
    location: 'Sanjay Gandhi National Park, Mumbai',
    type: 'past',
    imageId: 'activity-awareness-camp',
    leader: {
      name: 'Rajesh Kumar',
      contact: 'rajesh.k@example.com / +91 98765 43210',
      imageId: 'volunteer-1',
    },
  },
   {
    id: '6',
    name: 'Waste Segregation Drive',
    description: 'A community drive to promote and practice waste segregation in local neighborhoods.',
    date: '2025-10-15',
    time: '09:00 AM - 11:00 AM',
    location: 'Dadar, Mumbai',
    type: 'past',
    imageId: 'activity-waste-segregation',
     leader: {
      name: 'Priya Sharma',
      contact: 'priya.s@example.com / +91 87654 32109',
      imageId: 'volunteer-2',
    },
  },
  {
    id: '7',
    name: 'Beach Cleanup at Versova',
    description: 'Join the ongoing efforts to clean Versova Beach, a flagship project of our NGO.',
    date: '2025-10-20',
    time: '07:00 AM - 10:00 AM',
    location: 'Versova Beach, Mumbai',
    type: 'past',
    imageId: 'activity-beach-cleaning',
     leader: {
      name: 'Rajesh Kumar',
      contact: 'rajesh.k@example.com / +91 98765 43210',
      imageId: 'volunteer-1',
    },
  },
  {
    id: '8',
    name: 'Green Powai Plantation',
    description: 'A focused tree plantation drive around Powai Lake to increase green cover.',
    date: '2025-10-22',
    time: '08:00 AM - 11:00 AM',
    location: 'Powai Lake Area, Mumbai',
    type: 'past',
    imageId: 'activity-tree-plantation',
    leader: {
      name: 'Priya Sharma',
      contact: 'priya.s@example.com / +91 87654 32109',
      imageId: 'volunteer-2',
    },
  }
];

export const volunteers: Volunteer[] = [
  {
    id: 'v1',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '123-456-7890',
    city: 'Greenfield',
    interests: ['Tree Plantation', 'Awareness Camps'],
    joinedDate: '2023-01-15',
  },
  {
    id: 'v2',
    name: 'John Smith',
    email: 'john.smith@example.com',
    phone: '098-765-4321',
    city: 'Metropolis',
    interests: ['Beach Cleaning', 'Waste Management'],
    joinedDate: '2023-02-20',
  },
  {
    id: 'v3',
    name: 'Emily White',
    email: 'emily.white@example.com',
    phone: '555-555-5555',
    city: 'Greenfield',
    interests: ['E-Waste Management'],
    joinedDate: '2023-05-10',
  },
];

export const impactStats = {
  wasteCollected: 1250, // in kg
  treesPlanted: 800,
  carbonSaved: 3100, // in kg
};

export const topVolunteers = [
  { name: 'Priya Sharma', hours: 120 },
  { name: 'Rahul Kumar', hours: 115 },
  { name: 'Anjali Singh', hours: 100 },
];

export const getImageById = (id: string) => {
  return PlaceHolderImages.find(img => img.id === id);
};

export const carbonFactors = {
  wasteRecycled: 1.6, // kg CO2 saved per kg of general segregated waste
  treePlanted: {
    mixed: 21,
    neem: 25,
    banyan: 30,
    mango: 18,
  },
  electricitySaved: 0.85, // kg CO2 saved per kWh
  eWasteRecycled: {
    mobile: 12,
    laptop: 25,
    battery: 5,
    appliance: 8,
    mixed: 12.5,
  },
  beachClean: {
    plastic: 1.5, // kg CO2 saved per kg of plastic
    metal: 2.1,
    glass: 0.8,
    organic: 0.2,
  },
};
