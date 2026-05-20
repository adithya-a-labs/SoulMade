import p1 from "@/assets/p1.png";
import p2 from "@/assets/p2.png";
import p3 from "@/assets/p3.png";
import p4 from "@/assets/p4.png";
import p5 from "@/assets/p5.png";
import p6 from "@/assets/p6.png";

import a1 from "@/assets/a1.png";
import a2 from "@/assets/a2.png";
import a3 from "@/assets/a3.png";
import a4 from "@/assets/a4.png";

export const paintings = [
  {
    id: "1",
    title: "Vivid Dreams",
    medium: "Oil on Canvas",
    artistName: "Aarav Sharma",
    price: "₹12,500",
    style: "Abstract",
    imageUrl: p1,
    isNew: true,
  },
  {
    id: "2",
    title: "Spring Symphony",
    medium: "Acrylic on Canvas",
    artistName: "Meera Patel",
    price: "₹8,000",
    style: "Impressionism",
    imageUrl: p2,
    isNew: false,
  },
  {
    id: "3",
    title: "Midnight Bloom",
    medium: "Oil on Canvas",
    artistName: "Zoya Khan",
    price: "₹15,000",
    style: "Floral",
    imageUrl: p3,
    isNew: true,
  },
  {
    id: "4",
    title: "The Observer",
    medium: "Acrylic & Charcoal",
    artistName: "Rohan Desai",
    price: "₹18,500",
    style: "Portraits",
    imageUrl: p4,
    isNew: false,
  },
  {
    id: "5",
    title: "Silent Valley",
    medium: "Oil on Board",
    artistName: "Aarav Sharma",
    price: "₹22,000",
    style: "Impressionism",
    imageUrl: p5,
    isNew: false,
  },
  {
    id: "6",
    title: "Autumn Arrangement",
    medium: "Acrylic on Canvas",
    artistName: "Kavya Singh",
    price: "₹9,500",
    style: "Floral",
    imageUrl: p6,
    isNew: true,
  },
];

export const artists = [
  {
    id: "a1",
    name: "Meera Patel",
    location: "Mumbai",
    bio: "Painting the chaos of the city with the colors of my mind. Self-taught.",
    specialty: "Impressionism & Abstract",
    avatarUrl: a1,
  },
  {
    id: "a2",
    name: "Rohan Desai",
    location: "Pune",
    bio: "Capturing fleeting emotions in oil. I paint to remember.",
    specialty: "Portraits & Figures",
    avatarUrl: a2,
  },
  {
    id: "a3",
    name: "Zoya Khan",
    location: "Delhi",
    bio: "Obsessed with textures, bold strokes, and untamed flowers.",
    specialty: "Floral Expressionism",
    avatarUrl: a3,
  },
  {
    id: "a4",
    name: "Aarav Sharma",
    location: "Bangalore",
    bio: "Finding stillness in abstract noise. My art is my meditation.",
    specialty: "Abstract Landscapes",
    avatarUrl: a4,
  },
];
