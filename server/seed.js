const mongoose = require('mongoose');
const Project = require('./models/Project');
const Journal = require('./models/Journal');
const Testimonial = require('./models/Testimonial');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/interiors';

const projects = [
  {
    title: 'The Serene Villa',
    category: 'living',
    location: 'Mumbai, 2024',
    year: '2024',
    image: 'assets/images/project_living_room.jpg',
    index: 0,
    isWide: false
  },
  {
    title: 'Azure Dream Suite',
    category: 'bedroom',
    location: 'Bangalore, 2024',
    year: '2024',
    image: 'assets/images/project_bedroom.jpg',
    index: 1,
    isWide: false
  },
  {
    title: 'Focused Flow Studio',
    category: 'office',
    location: 'Delhi, 2023',
    year: '2023',
    image: 'assets/images/project_office.jpg',
    index: 2,
    isWide: false
  },
  {
    title: 'The Penthouse Edition',
    category: 'luxury',
    location: 'Dubai, 2025',
    year: '2025',
    image: 'assets/images/project_luxury.jpg',
    index: 3,
    isWide: false
  },
  {
    title: 'The Culinary Atelier',
    category: 'luxury',
    location: 'Singapore, 2024',
    year: '2024',
    image: 'assets/images/project_kitchen.png',
    index: 4,
    isWide: false
  },
  {
    title: 'Pure Serenity Spa',
    category: 'luxury',
    location: 'Bali, 2024',
    year: '2024',
    image: 'assets/images/project_bathroom.png',
    index: 5,
    isWide: false
  },
  {
    title: 'The Industrial Loft',
    category: 'office',
    location: 'New York, 2023',
    year: '2023',
    image: 'assets/images/project_loft.png',
    index: 6,
    isWide: false
  },
  {
    title: 'Luminous Greenery',
    category: 'living',
    location: 'London, 2025',
    year: '2025',
    image: 'assets/images/project_sunroom.png',
    index: 7,
    isWide: true
  }
];

const testimonials = [
  {
    text: "Lumière transformed our apartment into something we never imagined possible. Every morning feels like waking up in a luxury hotel. The team understood our vision better than we did.",
    author: "Arjun Rawal",
    info: "Architect, Mumbai",
    avatar: "AR"
  },
  {
    text: "Working with Lumière was a seamless, joyful experience from start to finish. The attention to detail — from lighting angles to textile choices — is simply unmatched.",
    author: "Sana Priya",
    info: "Entrepreneur, Bangalore",
    avatar: "SP"
  },
  {
    text: "Our penthouse was a blank canvas. Lumière painted it into a masterpiece. Professional, aesthetic, and deeply human — they made the process as beautiful as the result.",
    author: "Kavitha Menon",
    info: "Creative Director, Dubai",
    avatar: "KM"
  }
];

const journals = [
  {
    title: "The Rise of Japandi: Why This Hybrid Style Defines 2025 Interiors",
    tag: "Trends",
    description: "Japandi — the marriage of Japanese minimalism and Scandinavian warmth — is redefining how we think about home as sanctuary.",
    image: "assets/images/blog_trends.jpg",
    isFeatured: true
  },
  {
    title: "Olive, Sky & Stone: The Palette That Calms Every Room",
    tag: "Color",
    description: "Discover why earth tones and sky blues are the new neutrals for elevated living spaces.",
    image: "assets/images/blog_color.jpg",
    isFeatured: false
  },
  {
    title: "How One Consultation Changed Everything: Our Design Discovery Method",
    tag: "Process",
    description: "A single session can unlock your home's potential. Here's how our designers guide you through the process.",
    image: "assets/images/about_image.jpg",
    isFeatured: false
  }
];

async function seedDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log('Projects seeded');

    await Testimonial.deleteMany({});
    await Testimonial.insertMany(testimonials);
    console.log('Testimonials seeded');

    await Journal.deleteMany({});
    await Journal.insertMany(journals);
    console.log('Journal seeded');

    console.log('Seeding complete!');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seedDB();
