const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Movie = require('./models/Movie');

dotenv.config();

const sampleMovies = [
  { title: "Dhurandhar 2", year: 2026, genre: "Action", rating: 9.1, numRatings: 120, poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80", desc: "High-octane action in a high-stakes espionage grid." },
  { title: "Blade Runner 2099", year: 2026, genre: "Sci-Fi", rating: 8.9, numRatings: 95, poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80", desc: "Replicant technology advances into deep space colonies." },
  { title: "Sub-Zero Protocol", year: 2025, genre: "Thriller", rating: 8.4, numRatings: 44, poster: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&q=80", desc: "Arctic research base loses communication after tapping unknown ice signals." },
  { title: "Cyber-Symphony", year: 2026, genre: "Animation", rating: 9.0, numRatings: 80, poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80", desc: "An AI conductor builds music that shapes real-world architecture." },
  { title: "Neon Noir", year: 2024, genre: "Crime", rating: 8.2, numRatings: 61, poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&q=80", desc: "A rain-drenched detective unravels memory-wiping cartels." },
  { title: "Hyperdrive", year: 2025, genre: "Sci-Fi", rating: 8.7, numRatings: 110, poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&q=80", desc: "Faster-than-light travel unlocks parallel universe echoes." }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Movie.deleteMany();
    await Movie.insertMany(sampleMovies);
    console.log("Database Seeded Successfully with Sample Movies!");
    process.exit();
  } catch (err) {
    console.error("Seeding Error:", err);
    process.exit(1);
  }
};

seedDB();