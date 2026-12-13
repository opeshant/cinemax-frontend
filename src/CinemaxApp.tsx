import React, { useState, useEffect, useMemo, useContext, createContext, useRef } from 'react';
import {
  Film, Search, MapPin, Bell, User, Star, Clock, Calendar, Ticket, Play,
  Heart, Share2, ChevronLeft, ChevronRight, ChevronDown, X, Check,
  CheckCircle2, AlertCircle, CreditCard, Smartphone, Building2, Wallet, Gift,
  ShieldCheck, Download, Trash2, Edit3, LogOut, Menu, SlidersHorizontal,
  Sparkles, TrendingUp, Percent, HelpCircle, Mail, Phone, Lock, Eye, EyeOff,
  Accessibility, Plus, Copy, ArrowLeft, ArrowRight, RefreshCw, Info, Award,
  Globe, Flame, Popcorn, Car, Volume2, Layers, Send
} from 'lucide-react';

// ============================================================================
// 1. MOCK DATA & CONSTANTS
// ============================================================================

const CITIES = ['Pune', 'Mumbai', 'Bengaluru', 'Delhi', 'Hyderabad', 'Chennai'];

const GENRES = [
  { name: 'Action', color: 'from-red-600/30 to-orange-600/20 border-red-500/30', icon: Flame },
  { name: 'Sci-Fi', color: 'from-cyan-600/30 to-blue-600/20 border-cyan-500/30', icon: Sparkles },
  { name: 'Thriller', color: 'from-purple-600/30 to-indigo-600/20 border-purple-500/30', icon: Eye },
  { name: 'Drama', color: 'from-amber-600/30 to-yellow-600/20 border-amber-500/30', icon: Award },
  { name: 'Comedy', color: 'from-emerald-600/30 to-teal-600/20 border-emerald-500/30', icon: Popcorn },
  { name: 'Horror', color: 'from-rose-900/40 to-red-900/20 border-rose-500/30', icon: AlertCircle },
  { name: 'Romance', color: 'from-pink-600/30 to-rose-500/20 border-pink-500/30', icon: Heart },
  { name: 'Animation', color: 'from-sky-600/30 to-indigo-500/20 border-sky-500/30', icon: Layers },
  { name: 'Adventure', color: 'from-lime-600/30 to-emerald-600/20 border-lime-500/30', icon: Globe },
  { name: 'Documentary', color: 'from-slate-600/30 to-zinc-600/20 border-slate-500/30', icon: Film },
];

const MOVIES = [
  {
    id: 'mov-1',
    title: 'Solaris Horizon',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
    description: 'When a rogue gravitational anomaly threatens Earth, a team of deep-space engineers embarks on a one-way voyage across the outer rim to ignite an artificial star.',
    genres: ['Sci-Fi', 'Adventure', 'Action'],
    language: 'English',
    formats: ['2D', '3D', 'IMAX', '4DX'],
    duration: '2h 38m',
    rating: 9.1,
    votes: '142.5K',
    certification: 'UA',
    releaseDate: '2026-11-20',
    releaseYear: 2026,
    director: 'Christopher Vance',
    cast: ['Aarav Kapoor', 'Elena Rostova', 'Marcus Thorne', 'Maya Lin'],
    status: 'Now Showing',
    trendingRank: 1,
    featured: true,
    trailerId: 'dQw4w9WgXcQ',
    reviews: [
      { id: 'r1', user: 'Rohan M.', rating: 5, date: '2 days ago', comment: 'Jaw-dropping IMAX visuals and an unforgettable Hans-style score. Must watch on the biggest screen!' },
      { id: 'r2', user: 'Priya S.', rating: 4.5, date: '5 days ago', comment: 'Gripping from start to finish. The zero-gravity docking sequence gave me chills.' },
    ]
  },
  {
    id: 'mov-2',
    title: 'Agni: The Last Kingdom',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80',
    description: 'In ancient Deccan, a banished warrior returns to reclaim the obsidian throne and unite five fractured clans against an empire of iron.',
    genres: ['Action', 'Drama', 'Adventure'],
    language: 'Hindi',
    formats: ['2D', 'IMAX', '4DX'],
    duration: '2h 52m',
    rating: 8.9,
    votes: '218.2K',
    certification: 'UA',
    releaseDate: '2026-12-01',
    releaseYear: 2026,
    director: 'S. Rajamouli Verma',
    cast: ['Vikramaditya Rao', 'Ananya Deshmukh', 'Kabir Bedi Jr.', 'Zoya Khan'],
    status: 'Now Showing',
    trendingRank: 2,
    featured: true,
    trailerId: 'dQw4w9WgXcQ',
    reviews: [
      { id: 'r3', user: 'Siddharth K.', rating: 5, date: '1 day ago', comment: 'Pure goosebumps! The interval block is peak Indian cinema.' },
    ]
  },
  {
    id: 'mov-3',
    title: 'Neon Shadows: Tokyo Drift',
    poster: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1600&q=80',
    description: 'A cyber-forensics detective hunts a ghost hacker through the rain-slicked underbelly of Neo-Shibuya before a city-wide blackout erases all memories.',
    genres: ['Thriller', 'Sci-Fi', 'Action'],
    language: 'Japanese',
    formats: ['2D', 'IMAX'],
    duration: '2h 14m',
    rating: 8.7,
    votes: '89.4K',
    certification: 'A',
    releaseDate: '2026-11-28',
    releaseYear: 2026,
    director: 'Kenji Takahashi',
    cast: ['Haruto Sato', 'Yuki Nakamura', 'Renji Ito'],
    status: 'Now Showing',
    trendingRank: 3,
    featured: true,
    trailerId: 'dQw4w9WgXcQ',
    reviews: [
      { id: 'r4', user: 'Meera N.', rating: 4.5, date: '3 days ago', comment: 'Cyberpunk noir perfection. Every frame looks like a painting.' },
    ]
  },
  {
    id: 'mov-4',
    title: 'Kaveri Chronicles',
    poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=80',
    description: 'A sweeping generational saga following two rival merchant families along the sacred riverbanks whose destinies intertwine through love and betrayal.',
    genres: ['Drama', 'Romance'],
    language: 'Tamil',
    formats: ['2D'],
    duration: '2h 41m',
    rating: 8.6,
    votes: '112.0K',
    certification: 'U',
    releaseDate: '2026-11-15',
    releaseYear: 2026,
    director: 'Mani Karthik',
    cast: ['Surya Krishnan', 'Nithya Menon', 'Prakash Rajendran'],
    status: 'Now Showing',
    trendingRank: 4,
    featured: true,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-5',
    title: 'The Midnight Conjuring',
    poster: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1505635552518-3448ff116af3?auto=format&fit=crop&w=1600&q=80',
    description: 'After inheriting a Victorian estate in Shimla, a restoration architect uncovers a sealed cellar where time stops at 3:07 AM every night.',
    genres: ['Horror', 'Thriller'],
    language: 'English',
    formats: ['2D', '4DX'],
    duration: '1h 58m',
    rating: 8.1,
    votes: '64.8K',
    certification: 'A',
    releaseDate: '2026-12-05',
    releaseYear: 2026,
    director: 'James Wan-Lee',
    cast: ['Clara Vance', 'Devon Brooks', 'Rhea Sen'],
    status: 'Now Showing',
    trendingRank: 5,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-6',
    title: 'Deccan Express',
    poster: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1519817914152-22d216bb9170?auto=format&fit=crop&w=1600&q=80',
    description: 'A high-octane heist comedy aboard a luxury overnight train from Hyderabad to Mumbai where three clueless thieves accidentally steal the same diamond.',
    genres: ['Comedy', 'Action'],
    language: 'Telugu',
    formats: ['2D', '3D'],
    duration: '2h 18m',
    rating: 8.4,
    votes: '95.1K',
    certification: 'UA',
    releaseDate: '2026-11-22',
    releaseYear: 2026,
    director: 'Trivikram Shetty',
    cast: ['Arjun Reddy Jr.', 'Rashmika Nair', 'Brahmanandam Rao'],
    status: 'Now Showing',
    trendingRank: 6,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-7',
    title: 'Starlight Kingdom',
    poster: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80',
    description: 'A young lantern-maker and her talking fox journey beyond the floating clouds to restore the stolen constellations before the winter solstice.',
    genres: ['Animation', 'Adventure', 'Comedy'],
    language: 'English',
    formats: ['2D', '3D', 'IMAX'],
    duration: '1h 46m',
    rating: 8.8,
    votes: '78.3K',
    certification: 'U',
    releaseDate: '2026-11-18',
    releaseYear: 2026,
    director: 'Hayao Lin',
    cast: ['Emma Watson-Voice', 'Dev Patel-Voice', 'Awkwafina-Voice'],
    status: 'Now Showing',
    trendingRank: 0,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-8',
    title: 'Monsoon Letters',
    poster: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1501696461415-6bd6660c6942?auto=format&fit=crop&w=1600&q=80',
    description: 'Two strangers in Pune exchange anonymous postcards tucked inside second-hand books, unknowingly falling in love while working across the same street.',
    genres: ['Romance', 'Drama'],
    language: 'Hindi',
    formats: ['2D'],
    duration: '2h 05m',
    rating: 8.3,
    votes: '51.2K',
    certification: 'U',
    releaseDate: '2026-12-04',
    releaseYear: 2026,
    director: 'Imtiaz Kulkarni',
    cast: ['Ishaan Verma', 'Tara Sutaria-Roy', 'Pankaj Tripathi Jr.'],
    status: 'Now Showing',
    trendingRank: 0,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-9',
    title: 'Ocean of Giants',
    poster: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    description: 'Filmed over four years in 8K underwater IMAX, witness the secret migrations and haunting songs of the Indian Ocean’s blue whales.',
    genres: ['Documentary', 'Adventure'],
    language: 'English',
    formats: ['2D', 'IMAX'],
    duration: '1h 32m',
    rating: 9.0,
    votes: '32.4K',
    certification: 'U',
    releaseDate: '2026-11-10',
    releaseYear: 2026,
    director: 'Dr. Ananya Rao',
    cast: ['David Attenborough-Narrator'],
    status: 'Now Showing',
    trendingRank: 0,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-10',
    title: 'Zero Protocol',
    poster: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80',
    description: 'When an autonomous defense satellite goes rogue, a disgraced cryptographer has 12 hours to infiltrate a bunker in Bengaluru and pull the plug.',
    genres: ['Thriller', 'Action'],
    language: 'Hindi',
    formats: ['2D', '4DX'],
    duration: '2h 21m',
    rating: 8.2,
    votes: '74.9K',
    certification: 'UA',
    releaseDate: '2026-11-29',
    releaseYear: 2026,
    director: 'Neeraj Pandey-Sen',
    cast: ['Raghav Juyal', 'Kiara Advani-Sen', 'Manoj Bajpayee Jr.'],
    status: 'Now Showing',
    trendingRank: 0,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-11',
    title: 'Laugh Riot 2026',
    poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80',
    description: 'Four childhood friends accidentally double-book a destination wedding resort in Goa with a rival mafia family, leading to 48 hours of non-stop chaos.',
    genres: ['Comedy'],
    language: 'Hindi',
    formats: ['2D'],
    duration: '2h 09m',
    rating: 7.9,
    votes: '61.5K',
    certification: 'UA',
    releaseDate: '2026-12-06',
    releaseYear: 2026,
    director: 'Rohit Shetty-Kapoor',
    cast: ['Kartik Aryan-Roy', 'Varun Sharma', 'Kriti Sanon-Das'],
    status: 'Now Showing',
    trendingRank: 0,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  // Upcoming Movies
  {
    id: 'mov-12',
    title: 'Valkyrie Protocol',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80',
    description: 'In 2049, elite orbital pilots defend the lunar elevator from a syndicate of AI mercenaries.',
    genres: ['Sci-Fi', 'Action'],
    language: 'English',
    formats: ['2D', '3D', 'IMAX', '4DX'],
    duration: '2h 28m',
    rating: 9.0,
    votes: '48K Interested',
    certification: 'UA',
    releaseDate: '2026-12-25',
    releaseYear: 2026,
    director: 'Denis Villeneuve-Roy',
    cast: ['Liam Hemsworth', 'Zendaya-Cole', 'R Madhavan'],
    status: 'Upcoming',
    trendingRank: 0,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-13',
    title: 'Kalki: Dawn of Astra',
    poster: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    description: 'The mythological sci-fi epic returns as the ancient guardians awaken in the Himalayas.',
    genres: ['Action', 'Sci-Fi', 'Adventure'],
    language: 'Telugu',
    formats: ['2D', '3D', 'IMAX'],
    duration: '2h 55m',
    rating: 9.3,
    votes: '185K Interested',
    certification: 'UA',
    releaseDate: '2027-01-14',
    releaseYear: 2027,
    director: 'Nag Ashwin-Rao',
    cast: ['Prabhas-V', 'Deepika-P', 'Kamal-H'],
    status: 'Upcoming',
    trendingRank: 0,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-14',
    title: 'Whispers in the Fog',
    poster: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=80',
    description: 'A lighthouse keeper on the Konkan coast receives distress calls from a ship that sank fifty years ago.',
    genres: ['Horror', 'Thriller'],
    language: 'Hindi',
    formats: ['2D'],
    duration: '2h 02m',
    rating: 8.5,
    votes: '31K Interested',
    certification: 'A',
    releaseDate: '2027-01-22',
    releaseYear: 2027,
    director: 'Rahi Anil Barve',
    cast: ['Vicky Kaushal-M', 'Triptii Dimri-K'],
    status: 'Upcoming',
    trendingRank: 0,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  },
  {
    id: 'mov-15',
    title: 'Sakura Express',
    poster: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=600&q=80',
    backdrop: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80',
    description: 'An enchanting hand-drawn animated tale of two musicians crossing Japan on a magical spring train.',
    genres: ['Animation', 'Romance'],
    language: 'Japanese',
    formats: ['2D', 'IMAX'],
    duration: '1h 54m',
    rating: 9.1,
    votes: '42K Interested',
    certification: 'U',
    releaseDate: '2027-02-05',
    releaseYear: 2027,
    director: 'Makoto Shinkai-K',
    cast: ['Kana Hanazawa', 'Ryunosuke Kamiki'],
    status: 'Upcoming',
    trendingRank: 0,
    featured: false,
    trailerId: 'dQw4w9WgXcQ',
    reviews: []
  }
];

const SHOWTIME_TEMPLATES = [
  { time: '10:15 AM', status: 'Available', screen: 'Screen 1', format: '2D' },
  { time: '01:30 PM', status: 'Filling Fast', screen: 'Screen 2', format: 'IMAX' },
  { time: '04:45 PM', status: 'Available', screen: 'Screen 3', format: '3D' },
  { time: '07:30 PM', status: 'Almost Full', screen: 'Screen 1', format: 'IMAX' },
  { time: '10:15 PM', status: 'Sold Out', screen: 'Screen 4', format: '4DX' },
];

const CINEMAS = [
  // Pune
  { id: 'cin-p1', city: 'Pune', name: 'CINEMAX ICON: Phoenix Millennium', address: 'Wakad, Pimpri-Chinchwad, Pune 411057', distance: '2.4 km', rating: 4.8, priceRange: '₹180 - ₹450', minPrice: 180, isPremium: true, facilities: ['IMAX', 'Dolby Atmos', 'Recliner', 'Food Court', 'Parking'], formats: ['2D', '3D', 'IMAX', '4DX'], showtimes: SHOWTIME_TEMPLATES },
  { id: 'cin-p2', city: 'Pune', name: 'PVR Pavillion Luxe', address: 'Senapati Bapat Road, Shivajinagar, Pune 411016', distance: '4.1 km', rating: 4.7, priceRange: '₹220 - ₹520', minPrice: 220, isPremium: true, facilities: ['Dolby Atmos', 'Recliner', 'Food Court', 'Parking'], formats: ['2D', '3D', 'IMAX'], showtimes: SHOWTIME_TEMPLATES.slice(0, 4) },
  { id: 'cin-p3', city: 'Pune', name: 'INOX Bund Garden', address: 'Bund Garden Road, Sangamvadi, Pune 411001', distance: '6.8 km', rating: 4.4, priceRange: '₹150 - ₹350', minPrice: 150, isPremium: false, facilities: ['Dolby Atmos', 'Food Court', 'Parking'], formats: ['2D', '3D'], showtimes: SHOWTIME_TEMPLATES },
  // Mumbai
  { id: 'cin-m1', city: 'Mumbai', name: 'CINEMAX IMAX: Lower Parel', address: 'High Street Phoenix, Lower Parel, Mumbai 400013', distance: '1.8 km', rating: 4.9, priceRange: '₹220 - ₹550', minPrice: 220, isPremium: true, facilities: ['IMAX', '4DX', 'Dolby Atmos', 'Recliner', 'Parking'], formats: ['2D', '3D', 'IMAX', '4DX'], showtimes: SHOWTIME_TEMPLATES },
  { id: 'cin-m2', city: 'Mumbai', name: 'PVR Maison: Jio World Drive', address: 'Bandra Kurla Complex, Mumbai 400051', distance: '5.2 km', rating: 4.8, priceRange: '₹250 - ₹600', minPrice: 250, isPremium: true, facilities: ['Dolby Atmos', 'Recliner', 'Food Court', 'Parking'], formats: ['2D', '3D', 'IMAX'], showtimes: SHOWTIME_TEMPLATES.slice(0, 4) },
  { id: 'cin-m3', city: 'Mumbai', name: 'Cinepolis Andheri West', address: 'Fun Republic Mall, Andheri West, Mumbai 400053', distance: '7.5 km', rating: 4.5, priceRange: '₹170 - ₹390', minPrice: 170, isPremium: false, facilities: ['4DX', 'Food Court', 'Parking'], formats: ['2D', '3D', '4DX'], showtimes: SHOWTIME_TEMPLATES },
  // Bengaluru
  { id: 'cin-b1', city: 'Bengaluru', name: 'CINEMAX Orion IMAX', address: 'Orion Mall, Rajajinagar, Bengaluru 560055', distance: '3.1 km', rating: 4.8, priceRange: '₹200 - ₹480', minPrice: 200, isPremium: true, facilities: ['IMAX', 'Dolby Atmos', 'Recliner', 'Food Court', 'Parking'], formats: ['2D', '3D', 'IMAX', '4DX'], showtimes: SHOWTIME_TEMPLATES },
  { id: 'cin-b2', city: 'Bengaluru', name: 'PVR Director’s Cut: Forum Rex', address: 'Brigade Road, Bengaluru 560001', distance: '4.9 km', rating: 4.9, priceRange: '₹280 - ₹650', minPrice: 280, isPremium: true, facilities: ['Dolby Atmos', 'Recliner', 'Food Court', 'Parking'], formats: ['2D', '3D'], showtimes: SHOWTIME_TEMPLATES.slice(0, 4) },
  { id: 'cin-b3', city: 'Bengaluru', name: 'INOX Garuda Mall', address: 'Magrath Road, Ashok Nagar, Bengaluru 560025', distance: '5.5 km', rating: 4.4, priceRange: '₹160 - ₹360', minPrice: 160, isPremium: false, facilities: ['Dolby Atmos', 'Parking'], formats: ['2D', '3D'], showtimes: SHOWTIME_TEMPLATES },
  // Delhi
  { id: 'cin-d1', city: 'Delhi', name: 'CINEMAX Select CITYWALK', address: 'Saket District Centre, New Delhi 110017', distance: '2.9 km', rating: 4.9, priceRange: '₹210 - ₹520', minPrice: 210, isPremium: true, facilities: ['IMAX', '4DX', 'Dolby Atmos', 'Recliner', 'Parking'], formats: ['2D', '3D', 'IMAX', '4DX'], showtimes: SHOWTIME_TEMPLATES },
  { id: 'cin-d2', city: 'Delhi', name: 'PVR Priya: Vasant Vihar', address: 'Basant Lok, Vasant Vihar, New Delhi 110057', distance: '5.0 km', rating: 4.7, priceRange: '₹190 - ₹450', minPrice: 190, isPremium: true, facilities: ['IMAX', 'Dolby Atmos', 'Food Court'], formats: ['2D', '3D', 'IMAX'], showtimes: SHOWTIME_TEMPLATES.slice(0, 4) },
  { id: 'cin-d3', city: 'Delhi', name: 'INOX Nehru Place', address: 'Epicuria Mall, Nehru Place, New Delhi 110019', distance: '6.2 km', rating: 4.5, priceRange: '₹150 - ₹340', minPrice: 150, isPremium: false, facilities: ['Food Court', 'Parking'], formats: ['2D', '3D'], showtimes: SHOWTIME_TEMPLATES },
  // Hyderabad
  { id: 'cin-h1', city: 'Hyderabad', name: 'AMB Cinemas: Gachibowli', address: 'Sarath City Capital Mall, Kondapur, Hyderabad 500084', distance: '2.1 km', rating: 4.9, priceRange: '₹180 - ₹450', minPrice: 180, isPremium: true, facilities: ['Dolby Atmos', 'Recliner', 'Food Court', 'Parking'], formats: ['2D', '3D', 'IMAX'], showtimes: SHOWTIME_TEMPLATES },
  { id: 'cin-h2', city: 'Hyderabad', name: 'Prasads Multiplex: Necklace Rd', address: 'NTR Gardens, Khairatabad, Hyderabad 500063', distance: '4.7 km', rating: 4.8, priceRange: '₹160 - ₹400', minPrice: 160, isPremium: true, facilities: ['IMAX', 'Dolby Atmos', 'Food Court', 'Parking'], formats: ['2D', '3D', 'IMAX'], showtimes: SHOWTIME_TEMPLATES.slice(0, 4) },
  { id: 'cin-h3', city: 'Hyderabad', name: 'PVR Inorbit Cyberabad', address: 'Inorbit Mall, Madhapur, Hyderabad 500081', distance: '5.8 km', rating: 4.6, priceRange: '₹175 - ₹420', minPrice: 175, isPremium: false, facilities: ['4DX', 'Food Court', 'Parking'], formats: ['2D', '3D', '4DX'], showtimes: SHOWTIME_TEMPLATES },
  // Chennai
  { id: 'cin-c1', city: 'Chennai', name: 'SPI Sathyam Cinemas', address: 'Royapettah, Chennai 600014', distance: '2.5 km', rating: 4.9, priceRange: '₹150 - ₹380', minPrice: 150, isPremium: true, facilities: ['Dolby Atmos', 'Recliner', 'Food Court', 'Parking'], formats: ['2D', '3D', 'IMAX'], showtimes: SHOWTIME_TEMPLATES },
  { id: 'cin-c2', city: 'Chennai', name: 'Luxe Cinemas: Phoenix Marketcity', address: 'Velachery Main Rd, Chennai 600042', distance: '5.4 km', rating: 4.8, priceRange: '₹190 - ₹460', minPrice: 190, isPremium: true, facilities: ['IMAX', '4DX', 'Dolby Atmos', 'Parking'], formats: ['2D', '3D', 'IMAX', '4DX'], showtimes: SHOWTIME_TEMPLATES.slice(0, 4) },
  { id: 'cin-c3', city: 'Chennai', name: 'PVR VR Chennai', address: 'Jawaharlal Nehru Rd, Anna Nagar, Chennai 600040', distance: '6.9 km', rating: 4.6, priceRange: '₹160 - ₹390', minPrice: 160, isPremium: false, facilities: ['Dolby Atmos', 'Food Court', 'Parking'], formats: ['2D', '3D'], showtimes: SHOWTIME_TEMPLATES },
];

const OFFERS = [
  { id: 'off-1', code: 'CINEMA10', title: 'Flat 10% Off Movie Tickets', subtitle: 'Valid on all IMAX, 3D & 2D bookings above ₹300', category: 'Instant Discount', badge: '10% OFF', gradient: 'from-[#E50936]/30 to-rose-900/20', type: 'percent', value: 10, active: true },
  { id: 'off-2', code: 'MOVIE50', title: 'Save ₹50 Instantly', subtitle: 'Applicable on any weekend or weekday showtime', category: 'Instant Discount', badge: '₹50 OFF', gradient: 'from-[#F5B942]/25 to-amber-900/20', type: 'flat', value: 50, active: true },
  { id: 'off-3', code: 'FIRSTBOOK', title: 'First Booking Bonus ₹100 Off', subtitle: 'Special welcome reward for CINEMAX members', category: 'New User', badge: '₹100 OFF', gradient: 'from-emerald-600/25 to-teal-900/20', type: 'flat', value: 100, active: true },
  { id: 'off-4', code: 'HDFC20', title: '20% Cashback on Credit Cards', subtitle: 'Up to ₹150 cashback on HDFC & ICICI cards', category: 'Bank Offers', badge: 'BANK OFFER', gradient: 'from-blue-600/25 to-indigo-900/20', type: 'percent', value: 20, active: true },
  { id: 'off-5', code: 'UPIFREE', title: 'Zero Convenience Fee on UPI', subtitle: 'Pay via GPay, PhonePe or Paytm UPI', category: 'Wallet & UPI', badge: 'UPI PROMO', gradient: 'from-purple-600/25 to-fuchsia-900/20', type: 'flat', value: 35, active: true },
  { id: 'off-6', code: 'EXPIRED20', title: 'Diwali Blockbuster 20% Off', subtitle: 'Promotional period ended Nov 30, 2026', category: 'Expired', badge: 'EXPIRED', gradient: 'from-zinc-700/30 to-zinc-900/30', type: 'percent', value: 20, active: false },
];

const INITIAL_BOOKINGS = [
  {
    id: 'CMX-849201',
    movieId: 'mov-1',
    movieTitle: 'Solaris Horizon',
    moviePoster: MOVIES[0].poster,
    cinemaName: 'CINEMAX ICON: Phoenix Millennium',
    cinemaAddress: 'Wakad, Pimpri-Chinchwad, Pune 411057',
    city: 'Pune',
    date: '2026-12-18',
    showtime: '07:30 PM',
    screen: 'Screen 1',
    format: 'IMAX',
    language: 'English',
    seats: ['B5', 'B6'],
    category: 'Platinum',
    totalAmount: 983,
    status: 'Upcoming',
    bookedAt: '2026-12-12 18:45'
  },
  {
    id: 'CMX-731044',
    movieId: 'mov-2',
    movieTitle: 'Agni: The Last Kingdom',
    moviePoster: MOVIES[1].poster,
    cinemaName: 'PVR Pavillion Luxe',
    cinemaAddress: 'Senapati Bapat Road, Shivajinagar, Pune 411016',
    city: 'Pune',
    date: '2026-12-02',
    showtime: '04:45 PM',
    screen: 'Screen 2',
    format: 'IMAX',
    language: 'Hindi',
    seats: ['D4', 'D5', 'D6'],
    category: 'Gold',
    totalAmount: 974,
    status: 'Completed',
    bookedAt: '2026-12-01 11:20'
  }
];

const SEAT_ROWS = [
  { row: 'A', tier: 'Platinum', price: 450, cols: 10 },
  { row: 'B', tier: 'Platinum', price: 450, cols: 10 },
  { row: 'C', tier: 'Gold', price: 300, cols: 12 },
  { row: 'D', tier: 'Gold', price: 300, cols: 12 },
  { row: 'E', tier: 'Gold', price: 300, cols: 12 },
  { row: 'F', tier: 'Gold', price: 300, cols: 12 },
  { row: 'G', tier: 'Silver', price: 180, cols: 12 },
  { row: 'H', tier: 'Silver', price: 180, cols: 12 },
  { row: 'I', tier: 'Silver', price: 180, cols: 12 },
];

const OCCUPIED_SEATS = new Set(['A3', 'A4', 'B7', 'B8', 'C5', 'C6', 'D4', 'D5', 'D6', 'E8', 'E9', 'F2', 'G6', 'G7', 'H10']);
const ACCESSIBLE_SEATS = new Set(['I1', 'I2', 'I11', 'I12']);

// Helper to generate next 7 dates
function getUpcomingDates() {
  const dates = [];
  const base = new Date(2026, 11, 13); // Dec 13, 2026
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    dates.push({
      iso,
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : days[d.getDay()],
      dayNum: d.getDate(),
      month: months[d.getMonth()],
      full: `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`
    });
  }
  return dates;
}

const UPCOMING_DATES = getUpcomingDates();

// Dynamic pricing calculator
function calculatePricing(selectedSeats, couponCode) {
  const subtotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const ticketCount = selectedSeats.length;
  const convenienceFee = ticketCount * 35;
  const tax = Math.round(convenienceFee * 0.18);
  let discount = 0;

  if (couponCode) {
    const offer = OFFERS.find(o => o.code.toUpperCase() === couponCode.toUpperCase() && o.active);
    if (offer) {
      discount = offer.type === 'percent' ? Math.round((subtotal * offer.value) / 100) : offer.value;
      if (discount > subtotal) discount = subtotal;
    }
  }

  const grandTotal = Math.max(0, subtotal + convenienceFee + tax - discount);
  return { subtotal, ticketCount, convenienceFee, tax, discount, grandTotal };
}

// ============================================================================
// 2. CENTRALIZED STATE CONTEXT & LOCALSTORAGE PERSISTENCE
// ============================================================================

const AppContext = createContext(null);

function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [key, state]);

  return [state, setState];
}

// ============================================================================
// 3. REUSABLE UI COMPONENTS
// ============================================================================

// Graceful poster image with custom cinematic SVG/gradient fallback
function PosterImage({ src, alt, className = '', title = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`bg-gradient-to-br from-[#20202D] via-[#181824] to-[#E50936]/30 flex flex-col items-center justify-center p-4 text-center border border-white/10 ${className}`}>
        <Film className="w-10 h-10 text-[#E50936] mb-2 opacity-80" />
        <span className="font-semibold text-xs text-white/80 line-clamp-2">{title || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

// Locally generated deterministic SVG QR Code
function QRCodeSVG({ value = 'CMX-000000', size = 112 }) {
  const cells = 11;
  const hash = value.split('').reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 7), 137);
  const rects = [];

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c >= cells - 3) || (r >= cells - 3 && c < 3);
      const bit = ((hash * (r + 1) * (c + 3) + r * 17 + c * 31) % 7) > 2;
      if (isCorner || bit) {
        rects.push(
          <rect
            key={`${r}-${c}`}
            x={c * 10 + 5}
            y={r * 10 + 5}
            width="8.5"
            height="8.5"
            rx="1.5"
            fill="#09090F"
          />
        );
      }
    }
  }

  return (
    <div className="bg-white p-2 rounded-xl inline-block shadow-lg">
      <svg width={size} height={size} viewBox={`0 0 ${cells * 10 + 10} ${cells * 10 + 10}`}>
        {rects}
      </svg>
    </div>
  );
}

// Downloadable printable HTML ticket generator
function downloadPrintableTicket(booking) {
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>CINEMAX Ticket - ${booking.id}</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #09090F; color: #fff; display: flex; justify-content: center; padding: 40px 16px; }
    .ticket { background: #181824; border: 1px solid #333; border-radius: 20px; max-width: 420px; width: 100%; overflow: hidden; }
    .header { background: #E50936; padding: 20px; text-align: center; }
    .header h1 { margin: 0; letter-spacing: 3px; font-size: 22px; }
    .body { padding: 24px; }
    .title { font-size: 20px; font-weight: 700; margin: 0 0 6px; }
    .meta { color: #A1A1AA; font-size: 13px; margin-bottom: 18px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; border-top: 1px dashed #444; border-bottom: 1px dashed #444; padding: 16px 0; margin: 16px 0; }
    .label { font-size: 11px; color: #71717A; text-transform: uppercase; }
    .val { font-size: 14px; font-weight: 600; margin-top: 2px; }
    .footer { text-align: center; font-size: 12px; color: #A1A1AA; }
    .id { font-family: monospace; font-size: 16px; color: #F5B942; font-weight: 700; margin-bottom: 8px; }
  </style>
</head>
<body>
  <div class="ticket">
    <div class="header"><h1>CINEMAX DIGITAL TICKET</h1></div>
    <div class="body">
      <div class="title">${booking.movieTitle}</div>
      <div class="meta">${booking.language} • ${booking.format} • ${booking.cinemaName}</div>
      <div class="grid">
        <div><div class="label">Date</div><div class="val">${booking.date}</div></div>
        <div><div class="label">Showtime</div><div class="val">${booking.showtime}</div></div>
        <div><div class="label">Screen</div><div class="val">${booking.screen}</div></div>
        <div><div class="label">Seats (${booking.category})</div><div class="val">${booking.seats.join(', ')}</div></div>
      </div>
      <div class="footer">
        <div class="id">BOOKING ID: ${booking.id}</div>
        <div>Total Paid: ₹${booking.totalAmount}</div>
        <p>Present this digital ticket at the cinema entrance.</p>
      </div>
    </div>
  </div>
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `CINEMAX-Ticket-${booking.id}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Toast Notification Stack
function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border backdrop-blur-md transition-all animate-fadeIn ${
            t.type === 'error'
              ? 'bg-[#20202D]/95 border-[#EF4444]/50 text-white'
              : t.type === 'info'
              ? 'bg-[#20202D]/95 border-[#F5B942]/50 text-white'
              : 'bg-[#20202D]/95 border-[#22C55E]/50 text-white'
          }`}
        >
          {t.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0" />
          ) : t.type === 'info' ? (
            <Info className="w-5 h-5 text-[#F5B942] shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0" />
          )}
          <span className="text-sm font-medium flex-1">{t.message}</span>
          <button onClick={() => removeToast(t.id)} className="text-zinc-400 hover:text-white p-1">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

// Trailer Modal
function TrailerModal({ movie, onClose }) {
  if (!movie) return null;
  return (
    <div className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-md flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#181824] border border-white/10 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h3 className="font-heading font-bold text-lg text-white">{movie.title} — Official Trailer</h3>
            <p className="text-xs text-[#A1A1AA]">{movie.language} • {movie.genres.join(', ')}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="aspect-video bg-black relative">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${movie.trailerId}?autoplay=1&rel=0`}
            title={`${movie.title} Trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

// City Selector Modal
function CityModal({ isOpen, onClose, selectedCity, onSelectCity }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#181824] border border-white/10 rounded-2xl max-w-lg w-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-heading font-bold text-xl text-white">Select Your City</h3>
            <p className="text-xs text-[#A1A1AA] mt-0.5">Discover cinemas and showtimes near you</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CITIES.map(city => {
            const active = city === selectedCity;
            return (
              <button
                key={city}
                onClick={() => {
                  onSelectCity(city);
                  onClose();
                }}
                className={`p-4 rounded-xl border text-left transition flex flex-col items-center justify-center gap-2 ${
                  active
                    ? 'bg-[#E50936]/15 border-[#E50936] text-white'
                    : 'bg-[#20202D] border-white/10 text-[#A1A1AA] hover:border-white/30 hover:text-white'
                }`}
              >
                <MapPin className={`w-5 h-5 ${active ? 'text-[#E50936]' : 'text-[#F5B942]'}`} />
                <span className="font-semibold text-sm">{city}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Reusable Confirmation Dialog
function ConfirmDialog({ isOpen, title, message, confirmLabel = 'Confirm', onConfirm, onCancel, danger = false }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onCancel}>
      <div className="bg-[#181824] border border-white/10 rounded-2xl max-w-md w-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
        <h3 className="font-heading font-bold text-lg text-white mb-2">{title}</h3>
        <p className="text-sm text-[#A1A1AA] mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-sm font-semibold text-white transition ${
              danger ? 'bg-[#EF4444] hover:bg-red-600' : 'bg-[#E50936] hover:bg-rose-600'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// Movie Card Component
function MovieCard({ movie, onOpenDetails, onBook, onTrailer, showTrending = false, showNotify = false }) {
  const { notifiedMovies, toggleNotify, watchlist, toggleWatchlist } = useContext(AppContext);
  const isNotified = notifiedMovies.includes(movie.id);
  const isWishlisted = watchlist.includes(movie.id);

  return (
    <div className="group bg-[#20202D] rounded-2xl overflow-hidden border border-white/5 hover:border-[#E50936]/40 transition-all duration-300 flex flex-col shadow-lg hover:shadow-2xl hover:-translate-y-1">
      <div className="relative aspect-[2/3] overflow-hidden cursor-pointer" onClick={() => onOpenDetails(movie.id)}>
        <PosterImage
          src={movie.poster}
          alt={movie.title}
          title={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090F] via-[#09090F]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {showTrending && movie.trendingRank > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-[#E50936] text-white text-xs font-bold flex items-center gap-1 shadow-lg">
              <TrendingUp className="w-3.5 h-3.5" /> #{movie.trendingRank}
            </span>
          )}
          {movie.status === 'Upcoming' && (
            <span className="px-2.5 py-1 rounded-lg bg-[#F5B942] text-[#09090F] text-xs font-bold shadow-lg">
              Coming Soon
            </span>
          )}
          <span className="px-2 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-xs font-semibold border border-white/10">
            {movie.certification}
          </span>
        </div>

        {/* Watchlist heart */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleWatchlist(movie.id); }}
          aria-label="Toggle watchlist"
          className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md hover:bg-[#E50936] text-white transition"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#E50936] text-[#E50936]' : ''}`} />
        </button>

        {/* Bottom poster overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
            <Star className="w-3.5 h-3.5 text-[#F5B942] fill-[#F5B942]" />
            <span className="text-xs font-bold text-white">{movie.rating}</span>
            <span className="text-[10px] text-[#A1A1AA]">({movie.votes})</span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onTrailer(movie); }}
            className="p-2 rounded-full bg-white/15 hover:bg-[#E50936] backdrop-blur-md text-white transition"
            title="Watch Trailer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3
          onClick={() => onOpenDetails(movie.id)}
          className="font-heading font-bold text-base text-white group-hover:text-[#E50936] transition cursor-pointer line-clamp-1"
        >
          {movie.title}
        </h3>
        <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-1">
          {movie.genres.join(' • ')}
        </p>
        <div className="flex items-center justify-between text-[11px] text-[#71717A] mt-2 mb-4">
          <span>{movie.language}</span>
          <span>{movie.status === 'Upcoming' ? `Releases ${movie.releaseDate}` : movie.duration}</span>
        </div>

        <div className="mt-auto">
          {showNotify || movie.status === 'Upcoming' ? (
            <button
              onClick={() => toggleNotify(movie.id)}
              className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                isNotified
                  ? 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40'
                  : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              {isNotified ? 'Reminder Set' : 'Notify Me'}
            </button>
          ) : (
            <button
              onClick={() => onBook(movie.id)}
              className="w-full py-2.5 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-lg shadow-[#E50936]/20"
            >
              <Ticket className="w-3.5 h-3.5" /> Book Tickets
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. NAVIGATION BAR & FOOTER
// ============================================================================

function Navbar() {
  const {
    currentPage, navigate, selectedCity, setCityModalOpen, user, logout,
    recentSearches, addRecentSearch, addToast
  } = useContext(AppContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return MOVIES.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.language.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.genres.some(g => g.toLowerCase().includes(q)) ||
      m.cast.some(c => c.toLowerCase().includes(q))
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    addRecentSearch(searchQuery.trim());
    navigate('search', { query: searchQuery.trim() });
    setSearchOpen(false);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'movies', label: 'Movies' },
    { id: 'cinemas', label: 'Cinemas' },
    { id: 'offers', label: 'Offers' },
    { id: 'support', label: 'About Us' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#09090F]/85 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <button onClick={() => navigate('home')} className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E50936] to-rose-700 flex items-center justify-center shadow-lg shadow-[#E50936]/30 group-hover:scale-105 transition">
            <Film className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading font-extrabold text-xl tracking-wider text-white">
            CINE<span className="text-[#E50936]">MAX</span>
          </span>
        </button>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => navigate(link.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                currentPage === link.id
                  ? 'text-white bg-white/10'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* City Selector */}
          <button
            onClick={() => setCityModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#181824] hover:bg-[#20202D] border border-white/10 text-xs sm:text-sm font-medium text-white transition"
          >
            <MapPin className="w-4 h-4 text-[#E50936]" />
            <span className="max-w-[70px] sm:max-w-none truncate">{selectedCity}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#A1A1AA]" />
          </button>

          {/* Search Toggle */}
          <button
            onClick={() => setSearchOpen(v => !v)}
            aria-label="Search movies"
            className="p-2 rounded-xl bg-[#181824] hover:bg-[#20202D] border border-white/10 text-[#A1A1AA] hover:text-white transition"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(v => !v); setAvatarOpen(false); }}
              aria-label="Notifications"
              className="p-2 rounded-xl bg-[#181824] hover:bg-[#20202D] border border-white/10 text-[#A1A1AA] hover:text-white transition relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E50936]" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-[#181824] border border-white/10 rounded-2xl shadow-2xl p-4 z-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-sm text-white">Notifications</span>
                  <button onClick={() => setNotifOpen(false)} className="text-xs text-[#E50936]">Close</button>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#20202D] border border-white/5">
                    <p className="text-white font-medium">Use code CINEMA10</p>
                    <p className="text-[#A1A1AA] mt-0.5">Get flat 10% off on IMAX & 4DX shows this week!</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#20202D] border border-white/5">
                    <p className="text-white font-medium">Solaris Horizon IMAX</p>
                    <p className="text-[#A1A1AA] mt-0.5">New prime-time shows added in {selectedCity}.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Auth / User Avatar */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => { setAvatarOpen(v => !v); setNotifOpen(false); }}
                className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-[#181824] hover:bg-[#20202D] border border-white/10 transition"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E50936] to-[#F5B942] flex items-center justify-center text-xs font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:inline text-xs font-medium text-white max-w-[80px] truncate">{user.name.split(' ')[0]}</span>
              </button>
              {avatarOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#181824] border border-white/10 rounded-2xl shadow-2xl py-2 z-50">
                  <button
                    onClick={() => { navigate('profile'); setAvatarOpen(false); }}
                    className="w-full px-4 py-2.5 text-left text-sm text-white hover:bg-white/5 flex items-center gap-2.5"
                  >
                    <User className="w-4 h-4 text-[#A1A1AA]" /> My Profile
                  </button>
                  <button
                    onClick={() => { navigate('bookings'); setAvatarOpen(false); }}
                    className="w-full px-4 py-2.5 text-left text-sm text-white hover:bg-white/5 flex items-center gap-2.5"
                  >
                    <Ticket className="w-4 h-4 text-[#A1A1AA]" /> My Bookings
                  </button>
                  <div className="my-1 border-t border-white/10" />
                  <button
                    onClick={() => { logout(); setAvatarOpen(false); addToast('Logged out successfully', 'info'); }}
                    className="w-full px-4 py-2.5 text-left text-sm text-[#EF4444] hover:bg-white/5 flex items-center gap-2.5"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate('login')}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white text-xs font-semibold transition shadow-lg shadow-[#E50936]/20"
            >
              Sign In
            </button>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(v => !v)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-xl bg-[#181824] border border-white/10 text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-[#11111B] px-4 py-4">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-5 h-5 text-[#A1A1AA] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search movies, actors, directors, genres, languages..."
                className="w-full pl-12 pr-24 py-3 rounded-xl bg-[#20202D] border border-white/10 focus:border-[#E50936] focus:outline-none text-sm text-white placeholder-[#71717A]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-20 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-lg bg-[#E50936] text-white text-xs font-semibold"
              >
                Search
              </button>
            </form>

            {/* Instant Suggestions */}
            {suggestions.length > 0 && (
              <div className="mt-3 bg-[#181824] border border-white/10 rounded-xl divide-y divide-white/5 overflow-hidden">
                {suggestions.map(m => (
                  <button
                    key={m.id}
                    onClick={() => {
                      addRecentSearch(m.title);
                      navigate('movie-details', { movieId: m.id });
                      setSearchOpen(false);
                    }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-white/5 text-left transition"
                  >
                    <PosterImage src={m.poster} alt={m.title} className="w-10 h-14 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{m.title}</p>
                      <p className="text-xs text-[#A1A1AA] truncate">{m.language} • {m.genres.join(', ')}</p>
                    </div>
                    <span className="text-xs font-bold text-[#F5B942] flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-current" /> {m.rating}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Recent Searches */}
            {!searchQuery && recentSearches.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#71717A]">Recent:</span>
                {recentSearches.map(term => (
                  <button
                    key={term}
                    onClick={() => {
                      navigate('search', { query: term });
                      setSearchOpen(false);
                    }}
                    className="px-3 py-1 rounded-full bg-[#20202D] hover:bg-white/10 text-xs text-[#A1A1AA] hover:text-white transition"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#11111B] px-4 py-4 space-y-2">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => { navigate(link.id); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium ${
                currentPage === link.id ? 'bg-[#E50936] text-white' : 'text-[#A1A1AA] hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
          {!user && (
            <button
              onClick={() => { navigate('login'); setMobileMenuOpen(false); }}
              className="w-full py-3 rounded-xl bg-[#E50936] text-white text-sm font-semibold mt-2"
            >
              Sign In / Register
            </button>
          )}
        </div>
      )}
    </header>
  );
}

function Footer() {
  const { navigate, addToast } = useContext(AppContext);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }
    addToast('Subscribed to CINEMAX weekly releases & offers!', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-[#09090F] border-t border-white/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#E50936] flex items-center justify-center">
                <Film className="w-4 h-4 text-white" />
              </div>
              <span className="font-heading font-extrabold text-lg tracking-wider text-white">
                CINE<span className="text-[#E50936]">MAX</span>
              </span>
            </div>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              India’s premier cinematic ticketing experience. Discover blockbusters, reserve luxury IMAX & 4DX seats, and unlock exclusive rewards.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              <li><button onClick={() => navigate('movies')} className="hover:text-white transition">Now Showing</button></li>
              <li><button onClick={() => navigate('cinemas')} className="hover:text-white transition">Cinemas Near You</button></li>
              <li><button onClick={() => navigate('offers')} className="hover:text-white transition">Offers & Coupons</button></li>
              <li><button onClick={() => navigate('bookings')} className="hover:text-white transition">My Bookings</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Support & Legal</h4>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              <li><button onClick={() => navigate('support')} className="hover:text-white transition">Help Center & FAQs</button></li>
              <li><button onClick={() => navigate('support')} className="hover:text-white transition">Contact Support</button></li>
              <li><button onClick={() => addToast('Terms & Conditions viewed', 'info')} className="hover:text-white transition">Terms & Conditions</button></li>
              <li><button onClick={() => addToast('Privacy Policy viewed', 'info')} className="hover:text-white transition">Privacy Policy</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Stay Updated</h4>
            <p className="text-xs text-[#A1A1AA] mb-3">Get early access to IMAX pre-bookings and weekend promo codes.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#181824] border border-white/10 text-xs text-white focus:border-[#E50936] focus:outline-none"
              />
              <button type="submit" className="px-4 py-2 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white text-xs font-semibold transition">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© 2026 CINEMAX Entertainment Pvt. Ltd. All rights reserved.</p>
          <p>Crafted for cinema lovers across India.</p>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// 5. PAGE 1: HOME PAGE
// ============================================================================

function HomePage() {
  const { navigate, selectedCity, setTrailerMovie, startBookingFlow, addToast } = useContext(AppContext);
  const featuredMovies = useMemo(() => MOVIES.filter(m => m.featured), []);
  const [heroIdx, setHeroIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setHeroIdx(i => (i + 1) % featuredMovies.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, featuredMovies.length]);

  const currentHero = featuredMovies[heroIdx];
  const nowShowing = MOVIES.filter(m => m.status === 'Now Showing');
  const upcoming = MOVIES.filter(m => m.status === 'Upcoming');
  const trending = MOVIES.filter(m => m.trendingRank > 0).sort((a, b) => a.trendingRank - b.trendingRank);
  const cityCinemas = CINEMAS.filter(c => c.city === selectedCity);

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    addToast(`Promo code ${code} copied!`, 'success');
  };

  return (
    <div className="space-y-16">
      {/* A. Hero Carousel */}
      <section
        className="relative h-[520px] sm:h-[580px] w-full overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <PosterImage
          src={currentHero.backdrop}
          alt={currentHero.title}
          className="w-full h-full object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090F] via-[#09090F]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090F] via-transparent to-[#09090F]/40" />

        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#E50936] text-white text-xs font-bold uppercase tracking-wider">
                Featured Premiere
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[#F5B942] text-xs font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current" /> {currentHero.rating} / 10
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                {currentHero.releaseDate}
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white leading-tight">
              {currentHero.title}
            </h1>

            <div className="flex flex-wrap gap-2">
              {currentHero.genres.map(g => (
                <span key={g} className="px-3 py-1 rounded-lg bg-[#20202D]/80 border border-white/10 text-xs font-medium text-[#A1A1AA]">
                  {g}
                </span>
              ))}
              <span className="px-3 py-1 rounded-lg bg-[#20202D]/80 border border-white/10 text-xs font-medium text-[#F5B942]">
                {currentHero.formats.join(' • ')}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#A1A1AA] line-clamp-3 leading-relaxed">
              {currentHero.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => startBookingFlow(currentHero.id)}
                className="px-6 py-3.5 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white font-semibold text-sm flex items-center gap-2 shadow-xl shadow-[#E50936]/30 transition"
              >
                <Ticket className="w-4 h-4" /> Book Tickets
              </button>
              <button
                onClick={() => setTrailerMovie(currentHero)}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white font-semibold text-sm flex items-center gap-2 transition"
              >
                <Play className="w-4 h-4 fill-current" /> Watch Trailer
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <button
          onClick={() => setHeroIdx(i => (i - 1 + featuredMovies.length) % featuredMovies.length)}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/50 hover:bg-[#E50936] text-white items-center justify-center backdrop-blur-md transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setHeroIdx(i => (i + 1) % featuredMovies.length)}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/50 hover:bg-[#E50936] text-white items-center justify-center backdrop-blur-md transition"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {featuredMovies.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setHeroIdx(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === heroIdx ? 'w-8 bg-[#E50936]' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* B. Now Showing */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">Now Showing in {selectedCity}</h2>
              <p className="text-sm text-[#A1A1AA] mt-1">Book tickets for the latest blockbusters</p>
            </div>
            <button onClick={() => navigate('movies')} className="text-sm font-semibold text-[#E50936] hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nowShowing.slice(0, 8).map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onOpenDetails={(id) => navigate('movie-details', { movieId: id })}
                onBook={startBookingFlow}
                onTrailer={setTrailerMovie}
              />
            ))}
          </div>
        </section>

        {/* C. Trending Movies */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white flex items-center gap-2">
                <Flame className="w-6 h-6 text-[#E50936]" /> Trending Right Now
              </h2>
              <p className="text-sm text-[#A1A1AA] mt-1">Most booked movies across India this week</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.slice(0, 3).map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
                showTrending
                onOpenDetails={(id) => navigate('movie-details', { movieId: id })}
                onBook={startBookingFlow}
                onTrailer={setTrailerMovie}
              />
            ))}
          </div>
        </section>

        {/* D. Browse by Genre */}
        <section>
          <div className="mb-6">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">Browse by Genre</h2>
            <p className="text-sm text-[#A1A1AA] mt-1">Pick your mood and explore curated titles</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {GENRES.map(g => {
              const Icon = g.icon;
              return (
                <button
                  key={g.name}
                  onClick={() => navigate('movies', { genre: g.name })}
                  className={`p-5 rounded-2xl bg-gradient-to-br ${g.color} border hover:scale-[1.03] transition flex flex-col items-center justify-center gap-2.5 text-white`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="font-heading font-semibold text-sm">{g.name}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* E. Upcoming Movies */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">Coming Soon</h2>
              <p className="text-sm text-[#A1A1AA] mt-1">Get notified the moment pre-bookings open</p>
            </div>
            <button onClick={() => navigate('movies', { status: 'Upcoming' })} className="text-sm font-semibold text-[#E50936] hover:underline flex items-center gap-1">
              Explore Upcoming <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcoming.map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
                showNotify
                onOpenDetails={(id) => navigate('movie-details', { movieId: id })}
                onBook={startBookingFlow}
                onTrailer={setTrailerMovie}
              />
            ))}
          </div>
        </section>

        {/* F. Special Offers */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">Exclusive Offers & Deals</h2>
              <p className="text-sm text-[#A1A1AA] mt-1">Save more on every movie night</p>
            </div>
            <button onClick={() => navigate('offers')} className="text-sm font-semibold text-[#E50936] hover:underline flex items-center gap-1">
              View All Offers <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFERS.slice(0, 3).map(offer => (
              <div key={offer.id} className={`p-6 rounded-2xl bg-gradient-to-br ${offer.gradient} border border-white/10 flex flex-col justify-between`}>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-black/40 text-[#F5B942] text-xs font-bold mb-3">
                    {offer.badge}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-white">{offer.title}</h3>
                  <p className="text-xs text-[#A1A1AA] mt-1.5">{offer.subtitle}</p>
                </div>
                <div className="mt-5 flex items-center justify-between gap-2 bg-black/30 rounded-xl p-2.5 border border-white/10">
                  <code className="text-sm font-mono font-bold text-white tracking-wider pl-1">{offer.code}</code>
                  <button
                    onClick={() => copyCode(offer.code)}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#E50936] text-white text-xs font-semibold flex items-center gap-1.5 transition"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* G. Featured Cinemas */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">Featured Cinemas in {selectedCity}</h2>
              <p className="text-sm text-[#A1A1AA] mt-1">Luxury screens, Dolby Atmos & IMAX experiences</p>
            </div>
            <button onClick={() => navigate('cinemas')} className="text-sm font-semibold text-[#E50936] hover:underline flex items-center gap-1">
              All Cinemas <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cityCinemas.map(cinema => (
              <div key={cinema.id} className="bg-[#20202D] rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading font-bold text-base text-white">{cinema.name}</h3>
                    <span className="px-2 py-0.5 rounded-lg bg-[#22C55E]/15 text-[#22C55E] text-xs font-bold flex items-center gap-1 shrink-0">
                      <Star className="w-3 h-3 fill-current" /> {cinema.rating}
                    </span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] mt-1.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#E50936] shrink-0" /> {cinema.address}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {cinema.facilities.map(f => (
                      <span key={f} className="px-2 py-1 rounded-md bg-white/5 text-[11px] text-[#A1A1AA]">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => navigate('cinemas', { expandCinemaId: cinema.id })}
                  className="mt-5 w-full py-2.5 rounded-xl bg-white/10 hover:bg-[#E50936] text-white text-xs font-semibold transition"
                >
                  View Showtimes
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// ============================================================================
// 6. PAGE 2: MOVIES LISTING PAGE
// ============================================================================

function MoviesPage() {
  const { pageParams, navigate, setTrailerMovie, startBookingFlow } = useContext(AppContext);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState(pageParams?.genre || 'All');
  const [language, setLanguage] = useState('All');
  const [format, setFormat] = useState('All');
  const [status, setStatus] = useState(pageParams?.status || 'All');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popular');
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    if (pageParams?.genre) setGenre(pageParams.genre);
    if (pageParams?.status) setStatus(pageParams.status);
  }, [pageParams]);

  const filteredMovies = useMemo(() => {
    let list = MOVIES.filter(m => {
      if (search && !m.title.toLowerCase().includes(search.toLowerCase()) && !m.cast.some(c => c.toLowerCase().includes(search.toLowerCase()))) return false;
      if (genre !== 'All' && !m.genres.includes(genre)) return false;
      if (language !== 'All' && m.language !== language) return false;
      if (format !== 'All' && !m.formats.includes(format)) return false;
      if (status !== 'All' && m.status !== status) return false;
      if (m.rating < minRating) return false;
      return true;
    });

    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'latest') list = [...list].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    else if (sortBy === 'alpha') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [search, genre, language, format, status, minRating, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setGenre('All');
    setLanguage('All');
    setFormat('All');
    setStatus('All');
    setMinRating(0);
    setSortBy('popular');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white">Explore Movies</h1>
          <p className="text-sm text-[#A1A1AA] mt-1">Showing {filteredMovies.length} of {MOVIES.length} movies</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Filter by title or actor..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#181824] border border-white/10 text-sm text-white focus:border-[#E50936] focus:outline-none"
          />
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#181824] border border-white/10 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <select value={genre} onChange={e => setGenre(e.target.value)} className="px-3 py-2 rounded-xl bg-[#20202D] border border-white/10 text-xs text-white focus:outline-none">
          <option value="All">All Genres</option>
          {GENRES.map(g => <option key={g.name} value={g.name}>{g.name}</option>)}
        </select>

        <select value={language} onChange={e => setLanguage(e.target.value)} className="px-3 py-2 rounded-xl bg-[#20202D] border border-white/10 text-xs text-white focus:outline-none">
          <option value="All">All Languages</option>
          {['English', 'Hindi', 'Telugu', 'Tamil', 'Japanese'].map(l => <option key={l} value={l}>{l}</option>)}
        </select>

        <select value={format} onChange={e => setFormat(e.target.value)} className="px-3 py-2 rounded-xl bg-[#20202D] border border-white/10 text-xs text-white focus:outline-none">
          <option value="All">All Formats</option>
          {['2D', '3D', 'IMAX', '4DX'].map(f => <option key={f} value={f}>{f}</option>)}
        </select>

        <select value={status} onChange={e => setStatus(e.target.value)} className="px-3 py-2 rounded-xl bg-[#20202D] border border-white/10 text-xs text-white focus:outline-none">
          <option value="All">All Status</option>
          <option value="Now Showing">Now Showing</option>
          <option value="Upcoming">Upcoming</option>
        </select>

        <select value={minRating} onChange={e => setMinRating(Number(e.target.value))} className="px-3 py-2 rounded-xl bg-[#20202D] border border-white/10 text-xs text-white focus:outline-none">
          <option value={0}>Any Rating</option>
          <option value={8}>8.0+ Stars</option>
          <option value={8.5}>8.5+ Stars</option>
          <option value={9}>9.0+ Stars</option>
        </select>

        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-3 py-2 rounded-xl bg-[#20202D] border border-white/10 text-xs text-white focus:outline-none">
          <option value="popular">Sort: Most Popular</option>
          <option value="rating">Sort: Highest Rated</option>
          <option value="latest">Sort: Latest Releases</option>
          <option value="alpha">Sort: A to Z</option>
        </select>
      </div>

      {/* Results */}
      {filteredMovies.length === 0 ? (
        <div className="bg-[#181824] border border-white/10 rounded-2xl p-12 text-center">
          <Film className="w-12 h-12 text-[#71717A] mx-auto mb-3" />
          <h3 className="font-heading font-bold text-xl text-white">No movies match your filters</h3>
          <p className="text-sm text-[#A1A1AA] mt-1 mb-5">Try adjusting your genre, language, or rating criteria.</p>
          <button onClick={clearFilters} className="px-5 py-2.5 rounded-xl bg-[#E50936] text-white text-sm font-semibold">
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMovies.slice(0, visibleCount).map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onOpenDetails={(id) => navigate('movie-details', { movieId: id })}
                onBook={startBookingFlow}
                onTrailer={setTrailerMovie}
              />
            ))}
          </div>
          {visibleCount < filteredMovies.length && (
            <div className="text-center pt-4">
              <button
                onClick={() => setVisibleCount(c => c + 8)}
                className="px-6 py-3 rounded-xl bg-[#20202D] hover:bg-white/10 border border-white/10 text-sm font-semibold text-white transition"
              >
                Load More Movies ({filteredMovies.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ============================================================================
// 7. PAGE 3: MOVIE DETAILS PAGE
// ============================================================================

function MovieDetailsPage() {
  const {
    pageParams, navigate, selectedCity, setCityModalOpen, setTrailerMovie,
    watchlist, toggleWatchlist, addToast, startBookingFlow, movieReviews, addMovieReview, selectShowtimeAndGo
  } = useContext(AppContext);

  const movie = MOVIES.find(m => m.id === pageParams?.movieId) || MOVIES[0];
  const isWishlisted = watchlist.includes(movie.id);
  const [selectedDate, setSelectedDate] = useState(UPCOMING_DATES[0].iso);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const allReviews = [...(movieReviews[movie.id] || []), ...movie.reviews];
  const cityCinemas = CINEMAS.filter(c => c.city === selectedCity);
  const related = MOVIES.filter(m => m.id !== movie.id && m.genres.some(g => movie.genres.includes(g))).slice(0, 4);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    addToast(`Link for "${movie.title}" copied to clipboard!`, 'success');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    addMovieReview(movie.id, {
      id: `rev-${Date.now()}`,
      user: 'You',
      rating: reviewRating,
      date: 'Just now',
      comment: reviewText.trim()
    });
    setReviewText('');
    addToast('Thank you for your review!', 'success');
  };

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <div className="relative min-h-[460px] flex items-end">
        <PosterImage src={movie.backdrop} alt={movie.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090F] via-[#09090F]/80 to-[#09090F]/40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex flex-col md:flex-row gap-8 items-start md:items-end">
          <PosterImage
            src={movie.poster}
            alt={movie.title}
            title={movie.title}
            className="w-44 sm:w-56 aspect-[2/3] rounded-2xl object-cover shadow-2xl border border-white/15 shrink-0"
          />
          <div className="space-y-4 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-[#E50936] text-white text-xs font-bold">{movie.status}</span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-[#F5B942] text-xs font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current" /> {movie.rating} ({movie.votes})
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-xs">{movie.certification}</span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-xs">{movie.duration}</span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-xs">{movie.language}</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white">{movie.title}</h1>
            <p className="text-sm text-[#A1A1AA]">{movie.genres.join(' • ')} • Released {movie.releaseDate}</p>
            <p className="text-sm sm:text-base text-white/90 max-w-3xl leading-relaxed">{movie.description}</p>

            <div className="flex flex-wrap gap-3 pt-2">
              {movie.status === 'Now Showing' && (
                <button
                  onClick={() => startBookingFlow(movie.id)}
                  className="px-6 py-3 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-[#E50936]/30 transition"
                >
                  <Ticket className="w-4 h-4" /> Book Tickets
                </button>
              )}
              <button
                onClick={() => setTrailerMovie(movie)}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm flex items-center gap-2 transition"
              >
                <Play className="w-4 h-4 fill-current" /> Watch Trailer
              </button>
              <button
                onClick={() => toggleWatchlist(movie.id)}
                className={`px-5 py-3 rounded-xl border text-sm font-semibold flex items-center gap-2 transition ${
                  isWishlisted ? 'bg-[#E50936]/20 border-[#E50936] text-[#E50936]' : 'bg-white/5 border-white/15 text-white hover:bg-white/10'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                {isWishlisted ? 'In Watchlist' : 'Watchlist'}
              </button>
              <button
                onClick={handleShare}
                className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm font-semibold flex items-center gap-2 transition"
              >
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Cast & Crew */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#181824] border border-white/10 rounded-2xl p-6">
            <h3 className="font-heading font-bold text-lg text-white mb-3">Director & Formats</h3>
            <p className="text-sm text-[#A1A1AA] mb-2">Directed by <span className="text-white font-semibold">{movie.director}</span></p>
            <div className="flex flex-wrap gap-2 mt-3">
              {movie.formats.map(f => (
                <span key={f} className="px-3 py-1 rounded-lg bg-[#20202D] border border-white/10 text-xs font-semibold text-[#F5B942]">
                  {f}
                </span>
              ))}
            </div>
          </div>
          <div className="md:col-span-2 bg-[#181824] border border-white/10 rounded-2xl p-6">
            <h3 className="font-heading font-bold text-lg text-white mb-4">Top Cast</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {movie.cast.map(actor => (
                <div key={actor} className="p-3 rounded-xl bg-[#20202D] border border-white/5 flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#E50936]/20 text-[#E50936] flex items-center justify-center font-bold text-xs shrink-0">
                    {actor.charAt(0)}
                  </div>
                  <span className="text-xs font-medium text-white truncate">{actor}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrated Showtimes */}
        {movie.status === 'Now Showing' && (
          <section className="bg-[#181824] border border-white/10 rounded-2xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-heading font-bold text-2xl text-white">Showtimes in {selectedCity}</h2>
                <p className="text-xs text-[#A1A1AA] mt-0.5">Select a date and showtime to pick your seats</p>
              </div>
              <button onClick={() => setCityModalOpen(true)} className="text-xs font-semibold text-[#E50936] hover:underline flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Change City
              </button>
            </div>

            {/* Date Selector */}
            <div className="flex gap-2.5 overflow-x-auto pb-2">
              {UPCOMING_DATES.map(d => (
                <button
                  key={d.iso}
                  onClick={() => setSelectedDate(d.iso)}
                  className={`px-4 py-2.5 rounded-xl border text-center shrink-0 transition ${
                    selectedDate === d.iso
                      ? 'bg-[#E50936] border-[#E50936] text-white'
                      : 'bg-[#20202D] border-white/10 text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  <div className="text-[11px] font-medium">{d.label}</div>
                  <div className="text-base font-bold">{d.dayNum} {d.month}</div>
                </button>
              ))}
            </div>

            {/* Cinemas List */}
            <div className="space-y-4">
              {cityCinemas.map(cinema => (
                <div key={cinema.id} className="p-4 rounded-xl bg-[#20202D] border border-white/5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-heading font-bold text-base text-white">{cinema.name}</h4>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">{cinema.address}</p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {cinema.showtimes.map((st, idx) => {
                      const isSoldOut = st.status === 'Sold Out';
                      const colorClass = isSoldOut
                        ? 'border-zinc-700 text-zinc-500 cursor-not-allowed opacity-50'
                        : st.status === 'Almost Full'
                        ? 'border-[#EF4444]/60 text-[#EF4444] hover:bg-[#EF4444] hover:text-white'
                        : st.status === 'Filling Fast'
                        ? 'border-[#F5B942]/60 text-[#F5B942] hover:bg-[#F5B942] hover:text-[#09090F]'
                        : 'border-[#22C55E]/60 text-[#22C55E] hover:bg-[#22C55E] hover:text-[#09090F]';
                      return (
                        <button
                          key={idx}
                          disabled={isSoldOut}
                          onClick={() => selectShowtimeAndGo(movie.id, cinema.id, selectedDate, st)}
                          className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition flex flex-col items-center ${colorClass}`}
                        >
                          <span>{st.time}</span>
                          <span className="text-[10px] opacity-80">{st.format}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Reviews */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-heading font-bold text-2xl text-white">Audience Reviews ({allReviews.length})</h2>
            {allReviews.length === 0 ? (
              <p className="text-sm text-[#A1A1AA] bg-[#181824] p-6 rounded-2xl border border-white/10">Be the first to review {movie.title}!</p>
            ) : (
              allReviews.map(rev => (
                <div key={rev.id} className="bg-[#181824] border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm text-white">{rev.user}</span>
                    <span className="text-xs font-bold text-[#F5B942] flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-current" /> {rev.rating}/5
                    </span>
                  </div>
                  <p className="text-sm text-[#A1A1AA]">{rev.comment}</p>
                  <span className="text-[11px] text-[#71717A] mt-2 block">{rev.date}</span>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleReviewSubmit} className="bg-[#181824] border border-white/10 rounded-2xl p-6 h-fit space-y-4">
            <h3 className="font-heading font-bold text-lg text-white">Write a Review</h3>
            <div>
              <label className="text-xs text-[#A1A1AA] block mb-1.5">Your Rating</label>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map(n => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setReviewRating(n)}
                    className={`p-2 rounded-lg border ${reviewRating >= n ? 'bg-[#F5B942]/20 border-[#F5B942] text-[#F5B942]' : 'bg-[#20202D] border-white/10 text-zinc-500'}`}
                  >
                    <Star className={`w-4 h-4 ${reviewRating >= n ? 'fill-current' : ''}`} />
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={3}
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
              placeholder="Share your experience..."
              className="w-full p-3 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white focus:border-[#E50936] focus:outline-none"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white text-sm font-semibold transition">
              Post Review
            </button>
          </form>
        </section>

        {/* Related Movies */}
        {related.length > 0 && (
          <section>
            <h2 className="font-heading font-bold text-2xl text-white mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(m => (
                <MovieCard
                  key={m.id}
                  movie={m}
                  onOpenDetails={(id) => navigate('movie-details', { movieId: id })}
                  onBook={startBookingFlow}
                  onTrailer={setTrailerMovie}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 8. PAGE 4: CINEMA SELECTION PAGE
// ============================================================================

function CinemasPage() {
  const { selectedCity, setCityModalOpen, pageParams, selectShowtimeAndGo } = useContext(AppContext);
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(pageParams?.expandCinemaId || null);

  const cityCinemas = useMemo(() => {
    let list = CINEMAS.filter(c => c.city === selectedCity);
    if (filter === 'Premium') list = list.filter(c => c.isPremium);
    else if (filter === 'IMAX') list = list.filter(c => c.formats.includes('IMAX'));
    else if (filter === '4DX') list = list.filter(c => c.formats.includes('4DX'));
    else if (filter === 'Dolby Atmos') list = list.filter(c => c.facilities.includes('Dolby Atmos'));
    else if (filter === 'Lowest Price') list = [...list].sort((a, b) => a.minPrice - b.minPrice);
    return list;
  }, [selectedCity, filter]);

  const activeMovies = MOVIES.filter(m => m.status === 'Now Showing').slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white">Cinemas in {selectedCity}</h1>
          <p className="text-sm text-[#A1A1AA] mt-1">Explore multiplexes, IMAX screens, and live showtimes</p>
        </div>
        <button
          onClick={() => setCityModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#181824] border border-white/10 text-sm font-medium text-white flex items-center gap-2 w-fit"
        >
          <MapPin className="w-4 h-4 text-[#E50936]" /> Switch City
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {['All', 'Premium', 'IMAX', '4DX', 'Dolby Atmos', 'Lowest Price'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
              filter === f
                ? 'bg-[#E50936] border-[#E50936] text-white'
                : 'bg-[#181824] border-white/10 text-[#A1A1AA] hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Cinema Cards */}
      <div className="space-y-4">
        {cityCinemas.map(cinema => {
          const isExpanded = expandedId === cinema.id;
          return (
            <div key={cinema.id} className="bg-[#181824] border border-white/10 rounded-2xl overflow-hidden">
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-heading font-bold text-xl text-white">{cinema.name}</h2>
                    <span className="px-2 py-0.5 rounded-lg bg-[#22C55E]/15 text-[#22C55E] text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" /> {cinema.rating}
                    </span>
                    <span className="text-xs text-[#F5B942] font-semibold">{cinema.priceRange}</span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E50936]" /> {cinema.address} • {cinema.distance} away
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cinema.facilities.map(fac => (
                      <span key={fac} className="px-2.5 py-1 rounded-lg bg-[#20202D] text-[11px] text-[#A1A1AA]">
                        {fac}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => setExpandedId(isExpanded ? null : cinema.id)}
                  className="px-5 py-2.5 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white text-xs font-semibold flex items-center justify-center gap-2 shrink-0 transition"
                >
                  {isExpanded ? 'Hide Showtimes' : 'View Showtimes'}
                  <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {isExpanded && (
                <div className="border-t border-white/10 bg-[#11111B] p-6 space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">Now Playing Today ({UPCOMING_DATES[0].full})</p>
                  {activeMovies.map(movie => (
                    <div key={movie.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <PosterImage src={movie.poster} alt={movie.title} className="w-12 h-16 rounded-lg object-cover" />
                        <div>
                          <h4 className="font-semibold text-sm text-white">{movie.title}</h4>
                          <p className="text-xs text-[#A1A1AA]">{movie.language} • {movie.certification}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cinema.showtimes.map((st, idx) => (
                          <button
                            key={idx}
                            disabled={st.status === 'Sold Out'}
                            onClick={() => selectShowtimeAndGo(movie.id, cinema.id, UPCOMING_DATES[0].iso, st)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                              st.status === 'Sold Out'
                                ? 'border-zinc-700 text-zinc-500 cursor-not-allowed'
                                : 'border-[#22C55E]/50 text-[#22C55E] hover:bg-[#22C55E] hover:text-[#09090F]'
                            }`}
                          >
                            {st.time} ({st.format})
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 9. PAGE 5: SHOWTIME SELECTION PAGE
// ============================================================================

function ShowtimesPage() {
  const { booking, selectedCity, setCityModalOpen, selectShowtimeAndGo, navigate } = useContext(AppContext);
  const movie = MOVIES.find(m => m.id === booking.movieId) || MOVIES[0];
  const [selectedDate, setSelectedDate] = useState(booking.date || UPCOMING_DATES[0].iso);
  const cityCinemas = CINEMAS.filter(c => c.city === selectedCity);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <button onClick={() => navigate('movie-details', { movieId: movie.id })} className="text-xs text-[#A1A1AA] hover:text-white flex items-center gap-1.5">
        <ArrowLeft className="w-4 h-4" /> Back to Movie Details
      </button>

      <div className="bg-[#181824] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <PosterImage src={movie.poster} alt={movie.title} className="w-16 h-24 rounded-xl object-cover shrink-0" />
          <div>
            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-white">{movie.title}</h1>
            <p className="text-xs text-[#A1A1AA] mt-1">{movie.language} • {movie.genres.join(', ')} • {movie.duration}</p>
          </div>
        </div>
        <button onClick={() => setCityModalOpen(true)} className="px-4 py-2 rounded-xl bg-[#20202D] border border-white/10 text-xs font-semibold text-white flex items-center gap-2 w-fit">
          <MapPin className="w-4 h-4 text-[#E50936]" /> {selectedCity}
        </button>
      </div>

      {/* Horizontal Date Selector */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {UPCOMING_DATES.map(d => (
          <button
            key={d.iso}
            onClick={() => setSelectedDate(d.iso)}
            className={`px-5 py-3 rounded-2xl border text-center shrink-0 transition ${
              selectedDate === d.iso
                ? 'bg-[#E50936] border-[#E50936] text-white shadow-lg shadow-[#E50936]/25'
                : 'bg-[#181824] border-white/10 text-[#A1A1AA] hover:text-white'
            }`}
          >
            <div className="text-xs font-medium">{d.label}</div>
            <div className="text-lg font-bold">{d.dayNum} {d.month}</div>
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-[#A1A1AA]">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" /> Available</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#F5B942]" /> Filling Fast</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" /> Almost Full</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-zinc-600" /> Sold Out</span>
      </div>

      {/* Cinemas */}
      <div className="space-y-4">
        {cityCinemas.map(cinema => (
          <div key={cinema.id} className="bg-[#181824] border border-white/10 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <h3 className="font-heading font-bold text-lg text-white">{cinema.name}</h3>
              <p className="text-xs text-[#A1A1AA] mt-1">{cinema.address}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {cinema.facilities.map(f => (
                  <span key={f} className="px-2 py-0.5 rounded-md bg-[#20202D] text-[11px] text-[#A1A1AA]">{f}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {cinema.showtimes.map((st, idx) => {
                const isSoldOut = st.status === 'Sold Out';
                const styles = isSoldOut
                  ? 'border-zinc-700 text-zinc-500 cursor-not-allowed opacity-50'
                  : st.status === 'Almost Full'
                  ? 'border-[#EF4444]/60 text-[#EF4444] hover:bg-[#EF4444] hover:text-white'
                  : st.status === 'Filling Fast'
                  ? 'border-[#F5B942]/60 text-[#F5B942] hover:bg-[#F5B942] hover:text-[#09090F]'
                  : 'border-[#22C55E]/60 text-[#22C55E] hover:bg-[#22C55E] hover:text-[#09090F]';
                return (
                  <button
                    key={idx}
                    disabled={isSoldOut}
                    onClick={() => selectShowtimeAndGo(movie.id, cinema.id, selectedDate, st)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition flex flex-col items-center min-w-[92px] ${styles}`}
                  >
                    <span>{st.time}</span>
                    <span className="text-[10px] font-medium opacity-80">{st.format} • {st.screen}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 10. PAGE 6: INTERACTIVE SEAT SELECTION PAGE
// ============================================================================

function SeatSelectionPage() {
  const { booking, setBooking, navigate, addToast } = useContext(AppContext);
  const movie = MOVIES.find(m => m.id === booking.movieId) || MOVIES[0];
  const cinema = CINEMAS.find(c => c.id === booking.cinemaId) || CINEMAS[0];
  const selectedSeats = booking.selectedSeats || [];

  const pricing = calculatePricing(selectedSeats, booking.couponCode);

  const toggleSeat = (seatId, tier, price) => {
    if (OCCUPIED_SEATS.has(seatId)) return;
    const exists = selectedSeats.some(s => s.id === seatId);
    if (exists) {
      setBooking(prev => ({
        ...prev,
        selectedSeats: prev.selectedSeats.filter(s => s.id !== seatId)
      }));
    } else {
      if (selectedSeats.length >= 8) {
        addToast('Maximum 8 seats allowed per booking.', 'error');
        return;
      }
      setBooking(prev => ({
        ...prev,
        selectedSeats: [...prev.selectedSeats, { id: seatId, tier, price }]
      }));
    }
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      addToast('Please select at least 1 seat to continue.', 'error');
      return;
    }
    navigate('summary');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-12">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => navigate('showtimes')} className="text-xs text-[#A1A1AA] hover:text-white flex items-center gap-1.5">
          <ArrowLeft className="w-4 h-4" /> Change Showtime
        </button>
        <span className="text-xs text-[#A1A1AA]">{selectedSeats.length} / 8 seats selected</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Interactive Seat Map */}
        <div className="lg:col-span-2 bg-[#181824] border border-white/10 rounded-2xl p-5 sm:p-8 overflow-x-auto">
          {/* Curved Screen */}
          <div className="mb-10 flex flex-col items-center">
            <div className="w-4/5 max-w-md h-3 rounded-t-full bg-gradient-to-b from-white/70 to-transparent shadow-[0_-8px_25px_rgba(255,255,255,0.25)]" />
            <span className="text-[11px] tracking-[0.3em] text-[#A1A1AA] mt-2 font-semibold">ALL EYES THIS WAY</span>
          </div>

          {/* Seat Rows by Tier */}
          <div className="space-y-6 min-w-[460px]">
            {['Platinum', 'Gold', 'Silver'].map(tier => {
              const tierRows = SEAT_ROWS.filter(r => r.tier === tier);
              const tierPrice = tierRows[0].price;
              return (
                <div key={tier} className="space-y-2.5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                    <span className={`text-xs font-bold uppercase tracking-wider ${tier === 'Platinum' ? 'text-[#F5B942]' : 'text-[#A1A1AA]'}`}>
                      {tier} — ₹{tierPrice}
                    </span>
                    <span className="text-[11px] text-[#71717A]">{tier === 'Platinum' ? 'Luxury Recliners' : tier === 'Gold' ? 'Prime View' : 'Classic'}</span>
                  </div>
                  {tierRows.map(rowObj => (
                    <div key={rowObj.row} className="flex items-center justify-center gap-2">
                      <span className="w-6 text-xs font-bold text-[#71717A] text-center">{rowObj.row}</span>
                      <div className="flex gap-1.5 sm:gap-2">
                        {Array.from({ length: rowObj.cols }, (_, i) => {
                          const seatNum = i + 1;
                          const seatId = `${rowObj.row}${seatNum}`;
                          const isOccupied = OCCUPIED_SEATS.has(seatId);
                          const isAccessible = ACCESSIBLE_SEATS.has(seatId);
                          const isSelected = selectedSeats.some(s => s.id === seatId);
                          const isAisle = seatNum === Math.floor(rowObj.cols / 2);

                          let btnClass = 'bg-[#2A2A3B] border-white/15 text-[#A1A1AA] hover:border-white/50 hover:text-white';
                          if (isOccupied) btnClass = 'bg-zinc-800/70 border-zinc-700/50 text-zinc-600 cursor-not-allowed';
                          else if (isSelected) btnClass = 'bg-[#E50936] border-[#E50936] text-white scale-105 shadow-md shadow-[#E50936]/40';
                          else if (isAccessible) btnClass = 'bg-blue-600/25 border-blue-400/60 text-blue-300 hover:bg-blue-600/40';
                          else if (tier === 'Platinum') btnClass = 'bg-[#F5B942]/15 border-[#F5B942]/50 text-[#F5B942] hover:bg-[#F5B942]/30';

                          return (
                            <React.Fragment key={seatId}>
                              <button
                                disabled={isOccupied}
                                onClick={() => toggleSeat(seatId, tier, rowObj.price)}
                                title={`${seatId} (${tier} - ₹${rowObj.price})`}
                                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-t-lg rounded-b-sm border text-[10px] font-bold flex items-center justify-center transition-all ${btnClass}`}
                              >
                                {isAccessible && !isSelected ? <Accessibility className="w-3.5 h-3.5" /> : seatNum}
                              </button>
                              {isAisle && <div className="w-3 sm:w-5" />}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-10 pt-5 border-t border-white/10 flex flex-wrap justify-center gap-4 text-xs text-[#A1A1AA]">
            <span className="flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-[#2A2A3B] border border-white/15" /> Available</span>
            <span className="flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-[#E50936]" /> Selected</span>
            <span className="flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-zinc-800 border border-zinc-700" /> Occupied</span>
            <span className="flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-[#F5B942]/20 border border-[#F5B942]/60" /> Platinum</span>
            <span className="flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-blue-600/30 border border-blue-400/60" /> Accessible</span>
          </div>
        </div>

        {/* Right: Desktop Booking Summary Sidebar */}
        <div className="hidden lg:block bg-[#181824] border border-white/10 rounded-2xl p-6 sticky top-24 space-y-5">
          <div className="flex gap-3.5">
            <PosterImage src={movie.poster} alt={movie.title} className="w-16 h-24 rounded-xl object-cover shrink-0" />
            <div>
              <h3 className="font-heading font-bold text-lg text-white">{movie.title}</h3>
              <p className="text-xs text-[#A1A1AA] mt-0.5">{movie.language} • {booking.format || 'IMAX'}</p>
              <p className="text-xs text-[#F5B942] mt-1.5 font-medium">{cinema.name}</p>
              <p className="text-xs text-[#A1A1AA] mt-0.5">{booking.date} • {booking.showtime}</p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">Selected Seats ({pricing.ticketCount})</span>
              <span className="text-white font-semibold text-right max-w-[160px]">
                {selectedSeats.length ? selectedSeats.map(s => s.id).join(', ') : 'None'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">Ticket Subtotal</span>
              <span className="text-white">₹{pricing.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">Convenience Fee</span>
              <span className="text-white">₹{pricing.convenienceFee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">GST (18%)</span>
              <span className="text-white">₹{pricing.tax}</span>
            </div>
            <div className="border-t border-white/10 pt-3 flex justify-between text-base font-bold">
              <span className="text-white">Grand Total</span>
              <span className="text-[#F5B942]">₹{pricing.grandTotal}</span>
            </div>
          </div>

          <button
            onClick={handleContinue}
            disabled={selectedSeats.length === 0}
            className="w-full py-3.5 rounded-xl bg-[#E50936] hover:bg-rose-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-sm transition shadow-lg shadow-[#E50936]/25"
          >
            Continue to Summary
          </button>
        </div>
      </div>

      {/* Mobile Bottom Sheet Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#181824]/95 backdrop-blur-xl border-t border-white/10 px-4 py-3.5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-[#A1A1AA]">
            {selectedSeats.length ? `${selectedSeats.length} Seats: ${selectedSeats.map(s => s.id).join(', ')}` : 'Select seats'}
          </p>
          <p className="font-heading font-bold text-lg text-[#F5B942]">₹{pricing.grandTotal}</p>
        </div>
        <button
          onClick={handleContinue}
          disabled={selectedSeats.length === 0}
          className="px-6 py-3 rounded-xl bg-[#E50936] disabled:opacity-40 text-white text-sm font-semibold"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 11. PAGE 7: BOOKING SUMMARY PAGE
// ============================================================================

function BookingSummaryPage() {
  const { booking, setBooking, navigate, addToast } = useContext(AppContext);
  const movie = MOVIES.find(m => m.id === booking.movieId) || MOVIES[0];
  const cinema = CINEMAS.find(c => c.id === booking.cinemaId) || CINEMAS[0];
  const [couponInput, setCouponInput] = useState(booking.couponCode || '');
  const [couponMsg, setCouponMsg] = useState(null);

  const selectedSeats = booking.selectedSeats || [];
  const pricing = calculatePricing(selectedSeats, booking.couponCode);

  const applyCoupon = (codeToApply) => {
    const code = (codeToApply || couponInput).trim().toUpperCase();
    if (!code) return;
    const offer = OFFERS.find(o => o.code === code);
    if (!offer) {
      setCouponMsg({ type: 'error', text: 'Invalid promo code. Try CINEMA10, MOVIE50, or FIRSTBOOK.' });
      return;
    }
    if (!offer.active) {
      setCouponMsg({ type: 'error', text: `Promo code ${code} has expired.` });
      return;
    }
    setBooking(prev => ({ ...prev, couponCode: code }));
    setCouponInput(code);
    setCouponMsg({ type: 'success', text: `Coupon ${code} applied! You saved ₹${calculatePricing(selectedSeats, code).discount}.` });
    addToast(`Coupon ${code} applied!`, 'success');
  };

  const removeCoupon = () => {
    setBooking(prev => ({ ...prev, couponCode: '' }));
    setCouponInput('');
    setCouponMsg(null);
    addToast('Coupon removed', 'info');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-heading font-bold text-3xl text-white">Booking Summary</h1>
        <button onClick={() => navigate('seats')} className="text-xs font-semibold text-[#E50936] hover:underline flex items-center gap-1">
          <Edit3 className="w-3.5 h-3.5" /> Edit Seats
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Movie & Cinema Card */}
          <div className="bg-[#181824] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row gap-5">
            <PosterImage src={movie.poster} alt={movie.title} className="w-28 h-40 rounded-xl object-cover shrink-0" />
            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#E50936]/20 text-[#E50936] text-xs font-bold">{booking.format || 'IMAX'} • {movie.language}</span>
              <h2 className="font-heading font-bold text-2xl text-white">{movie.title}</h2>
              <p className="text-sm text-white font-medium">{cinema.name}</p>
              <p className="text-xs text-[#A1A1AA]">{cinema.address}</p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#F5B942] font-semibold">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {booking.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {booking.showtime}</span>
                <span className="flex items-center gap-1"><Film className="w-3.5 h-3.5" /> {booking.screen || 'Screen 1'}</span>
              </div>
            </div>
          </div>

          {/* Coupon Section */}
          <div className="bg-[#181824] border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="font-heading font-bold text-lg text-white flex items-center gap-2">
              <Percent className="w-5 h-5 text-[#F5B942]" /> Apply Promo Code
            </h3>
            <div className="flex gap-2.5">
              <input
                type="text"
                value={couponInput}
                onChange={e => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Enter code (e.g. CINEMA10)"
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white uppercase focus:border-[#E50936] focus:outline-none"
              />
              {booking.couponCode ? (
                <button onClick={removeCoupon} className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold">
                  Remove
                </button>
              ) : (
                <button onClick={() => applyCoupon()} className="px-5 py-2.5 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white text-sm font-semibold">
                  Apply
                </button>
              )}
            </div>

            {couponMsg && (
              <p className={`text-xs font-medium ${couponMsg.type === 'error' ? 'text-[#EF4444]' : 'text-[#22C55E]'}`}>
                {couponMsg.text}
              </p>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              {['CINEMA10', 'MOVIE50', 'FIRSTBOOK', 'EXPIRED20'].map(c => (
                <button
                  key={c}
                  onClick={() => applyCoupon(c)}
                  className="px-3 py-1 rounded-lg bg-[#20202D] hover:bg-white/10 border border-dashed border-white/20 text-xs font-mono text-[#A1A1AA] hover:text-white transition"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="bg-[#181824] border border-white/10 rounded-2xl p-6 h-fit space-y-5">
          <h3 className="font-heading font-bold text-lg text-white">Price Breakdown</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">Seats ({selectedSeats.map(s => s.id).join(', ')})</span>
              <span className="text-white font-medium">₹{pricing.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">Convenience Fee ({pricing.ticketCount} × ₹35)</span>
              <span className="text-white">₹{pricing.convenienceFee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A1A1AA]">GST (18%)</span>
              <span className="text-white">₹{pricing.tax}</span>
            </div>
            {pricing.discount > 0 && (
              <div className="flex justify-between text-[#22C55E] font-medium">
                <span>Discount ({booking.couponCode})</span>
                <span>-₹{pricing.discount}</span>
              </div>
            )}
            <div className="border-t border-white/10 pt-3 flex justify-between text-lg font-bold">
              <span className="text-white">Total Payable</span>
              <span className="text-[#F5B942]">₹{pricing.grandTotal}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('payment')}
            className="w-full py-3.5 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white font-semibold text-sm transition shadow-lg shadow-[#E50936]/25"
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 12. PAGE 8: PAYMENT PAGE (PROTOTYPE SIMULATION)
// ============================================================================

function PaymentPage() {
  const { booking, completeBooking, addToast, navigate } = useContext(AppContext);
  const movie = MOVIES.find(m => m.id === booking.movieId) || MOVIES[0];
  const cinema = CINEMAS.find(c => c.id === booking.cinemaId) || CINEMAS[0];
  const pricing = calculatePricing(booking.selectedSeats || [], booking.couponCode);

  const [method, setMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('cinema.fan@upi');
  const [cardName, setCardName] = useState('Aarav Sharma');
  const [simulateFail, setSimulateFail] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [failedState, setFailedState] = useState(false);

  const methods = [
    { id: 'UPI', label: 'UPI (GPay / PhonePe)', icon: Smartphone },
    { id: 'Credit Card', label: 'Credit Card', icon: CreditCard },
    { id: 'Debit Card', label: 'Debit Card', icon: CreditCard },
    { id: 'Net Banking', label: 'Net Banking', icon: Building2 },
    { id: 'Wallet', label: 'Digital Wallet', icon: Wallet },
    { id: 'Gift Card', label: 'CINEMAX Gift Card', icon: Gift },
  ];

  const handlePay = (e) => {
    e.preventDefault();
    setProcessing(true);
    setFailedState(false);
    setTimeout(() => {
      setProcessing(false);
      if (simulateFail) {
        setFailedState(true);
        addToast('Simulated payment failed. Please retry.', 'error');
      } else {
        completeBooking(pricing.grandTotal);
      }
    }, 1600);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="bg-[#F5B942]/10 border border-[#F5B942]/30 rounded-xl p-3.5 flex items-center gap-3 text-xs text-[#F5B942]">
        <ShieldCheck className="w-5 h-5 shrink-0" />
        <span><strong>Frontend Prototype Notice:</strong> This is a simulated payment flow. Do not enter real card or banking credentials.</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#181824] border border-white/10 rounded-2xl p-6 space-y-6">
          <h1 className="font-heading font-bold text-2xl text-white">Select Payment Method</h1>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {methods.map(m => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={`p-3.5 rounded-xl border text-left flex items-center gap-2.5 text-xs font-semibold transition ${
                    method === m.id
                      ? 'bg-[#E50936]/15 border-[#E50936] text-white'
                      : 'bg-[#20202D] border-white/10 text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0 text-[#F5B942]" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handlePay} className="space-y-4 pt-2">
            {method === 'UPI' && (
              <div>
                <label className="text-xs text-[#A1A1AA] block mb-1.5">Mock UPI ID</label>
                <input
                  type="text"
                  required
                  value={upiId}
                  onChange={e => setUpiId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white focus:border-[#E50936] focus:outline-none"
                />
              </div>
            )}

            {(method === 'Credit Card' || method === 'Debit Card') && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-[#A1A1AA] block mb-1.5">Cardholder Name (Mock)</label>
                  <input
                    type="text"
                    required
                    value={cardName}
                    onChange={e => setCardName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white focus:border-[#E50936] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" readOnly value="4111 •••• •••• 1111 (Test)" className="px-4 py-3 rounded-xl bg-[#20202D] border border-white/10 text-xs text-[#A1A1AA]" />
                  <input type="text" readOnly value="12/29 • CVV 123" className="px-4 py-3 rounded-xl bg-[#20202D] border border-white/10 text-xs text-[#A1A1AA]" />
                </div>
              </div>
            )}

            {(method === 'Net Banking' || method === 'Wallet' || method === 'Gift Card') && (
              <div className="p-4 rounded-xl bg-[#20202D] border border-white/10 text-xs text-[#A1A1AA]">
                Simulated {method} checkout ready. Click Pay Now to authorize ₹{pricing.grandTotal}.
              </div>
            )}

            {/* Simulate Failure Toggle */}
            <label className="flex items-center gap-2.5 text-xs text-[#A1A1AA] cursor-pointer pt-2">
              <input
                type="checkbox"
                checked={simulateFail}
                onChange={e => setSimulateFail(e.target.checked)}
                className="rounded accent-[#E50936]"
              />
              Simulate Payment Failure (for testing error handling)
            </label>

            {failedState && (
              <div className="p-4 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/40 text-xs text-[#EF4444] flex items-center justify-between">
                <span>Transaction declined by mock gateway. Uncheck failure simulation and retry.</span>
                <RefreshCw className="w-4 h-4 shrink-0" />
              </div>
            )}

            <button
              type="submit"
              disabled={processing}
              className="w-full py-3.5 rounded-xl bg-[#E50936] hover:bg-rose-600 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-[#E50936]/25"
            >
              {processing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Processing Secure Payment...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" /> Pay ₹{pricing.grandTotal} Now
                </>
              )}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-[#181824] border border-white/10 rounded-2xl p-6 h-fit space-y-4">
          <h3 className="font-heading font-bold text-lg text-white">Order Summary</h3>
          <div className="text-sm space-y-1.5">
            <p className="font-bold text-white">{movie.title}</p>
            <p className="text-xs text-[#A1A1AA]">{cinema.name}</p>
            <p className="text-xs text-[#A1A1AA]">{booking.date} • {booking.showtime}</p>
            <p className="text-xs text-[#F5B942] font-semibold">Seats: {(booking.selectedSeats || []).map(s => s.id).join(', ')}</p>
          </div>
          <div className="border-t border-white/10 pt-3 flex justify-between font-bold text-base">
            <span className="text-white">Amount</span>
            <span className="text-[#F5B942]">₹{pricing.grandTotal}</span>
          </div>
          <button onClick={() => navigate('summary')} className="w-full py-2 text-xs text-[#A1A1AA] hover:text-white">
            Back to Summary
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 13. PAGE 9: BOOKING CONFIRMATION PAGE
// ============================================================================

function BookingConfirmationPage() {
  const { lastCompletedBooking, navigate, addToast } = useContext(AppContext);
  const booking = lastCompletedBooking || INITIAL_BOOKINGS[0];

  const handleShare = () => {
    navigator.clipboard?.writeText(`I just booked ${booking.movieTitle} at ${booking.cinemaName} (${booking.date}, ${booking.showtime}) on CINEMAX!`).catch(() => {});
    addToast('Booking details copied to clipboard!', 'success');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-[#22C55E]/20 border border-[#22C55E]/50 text-[#22C55E] flex items-center justify-center mx-auto animate-bounce">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl text-white">Booking Confirmed!</h1>
        <p className="text-sm text-[#A1A1AA]">Your digital ticket is ready. Show the QR code at the cinema entrance.</p>
      </div>

      {/* Digital Ticket */}
      <div className="bg-[#181824] border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-gradient-to-r from-[#E50936] to-rose-700 px-6 py-4 flex items-center justify-between">
          <span className="font-heading font-extrabold tracking-widest text-white text-sm">CINEMAX DIGITAL TICKET</span>
          <span className="font-mono text-xs font-bold bg-black/30 px-3 py-1 rounded-full text-white">{booking.id}</span>
        </div>

        <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
          <PosterImage src={booking.moviePoster} alt={booking.movieTitle} className="w-32 h-48 rounded-2xl object-cover shrink-0 shadow-lg" />
          <div className="flex-1 space-y-3 text-center sm:text-left">
            <h2 className="font-heading font-bold text-2xl text-white">{booking.movieTitle}</h2>
            <p className="text-xs text-[#F5B942] font-semibold">{booking.language} • {booking.format} • {booking.screen}</p>
            <p className="text-sm text-white">{booking.cinemaName}</p>
            <p className="text-xs text-[#A1A1AA]">{booking.cinemaAddress}</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-dashed border-white/15 text-left">
              <div>
                <span className="text-[10px] uppercase text-[#71717A]">Date</span>
                <p className="text-sm font-bold text-white">{booking.date}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#71717A]">Showtime</span>
                <p className="text-sm font-bold text-white">{booking.showtime}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#71717A]">Seats ({booking.category})</span>
                <p className="text-sm font-bold text-[#F5B942]">{booking.seats.join(', ')}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 shrink-0 sm:border-l sm:border-dashed sm:border-white/15 sm:pl-6">
            <QRCodeSVG value={booking.id} size={110} />
            <span className="text-[10px] font-mono text-[#A1A1AA]">SCAN AT ENTRY</span>
            <span className="text-xs font-bold text-[#22C55E]">PAID ₹{booking.totalAmount}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => { downloadPrintableTicket(booking); addToast('Ticket downloaded!', 'success'); }}
          className="px-5 py-3 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white text-sm font-semibold flex items-center gap-2 transition"
        >
          <Download className="w-4 h-4" /> Download Ticket
        </button>
        <button
          onClick={() => navigate('bookings')}
          className="px-5 py-3 rounded-xl bg-[#20202D] hover:bg-white/10 border border-white/10 text-white text-sm font-semibold flex items-center gap-2 transition"
        >
          <Ticket className="w-4 h-4" /> View My Bookings
        </button>
        <button
          onClick={handleShare}
          className="px-5 py-3 rounded-xl bg-[#20202D] hover:bg-white/10 border border-white/10 text-white text-sm font-semibold flex items-center gap-2 transition"
        >
          <Share2 className="w-4 h-4" /> Share
        </button>
        <button
          onClick={() => navigate('home')}
          className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[#A1A1AA] hover:text-white text-sm font-semibold transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 14. PAGE 10: MY BOOKINGS PAGE
// ============================================================================

function MyBookingsPage() {
  const { bookings, cancelBooking, addToast, navigate } = useContext(AppContext);
  const [tab, setTab] = useState('Upcoming');
  const [ticketModal, setTicketModal] = useState(null);
  const [cancelId, setCancelId] = useState(null);

  const filtered = bookings.filter(b => b.status === tab);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <h1 className="font-heading font-bold text-3xl text-white">My Bookings</h1>

      <div className="flex gap-2 border-b border-white/10 pb-3">
        {['Upcoming', 'Completed', 'Cancelled'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition ${
              tab === t ? 'bg-[#E50936] text-white' : 'bg-[#181824] text-[#A1A1AA] hover:text-white'
            }`}
          >
            {t} ({bookings.filter(b => b.status === t).length})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#181824] border border-white/10 rounded-2xl p-12 text-center space-y-3">
          <Ticket className="w-12 h-12 text-[#71717A] mx-auto" />
          <h3 className="font-heading font-bold text-lg text-white">No {tab.toLowerCase()} bookings</h3>
          <p className="text-sm text-[#A1A1AA]">Ready for your next cinema experience?</p>
          <button onClick={() => navigate('movies')} className="px-5 py-2.5 rounded-xl bg-[#E50936] text-white text-sm font-semibold">
            Explore Movies
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(b => (
            <div key={b.id} className="bg-[#181824] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
              <div className="flex gap-4">
                <PosterImage src={b.moviePoster} alt={b.movieTitle} className="w-20 h-28 rounded-xl object-cover shrink-0" />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#F5B942] font-bold">{b.id}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      b.status === 'Upcoming' ? 'bg-[#22C55E]/20 text-[#22C55E]' :
                      b.status === 'Cancelled' ? 'bg-[#EF4444]/20 text-[#EF4444]' : 'bg-white/10 text-[#A1A1AA]'
                    }`}>
                      {b.status}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">{b.movieTitle}</h3>
                  <p className="text-xs text-[#A1A1AA]">{b.cinemaName}</p>
                  <p className="text-xs text-white font-medium">{b.date} • {b.showtime} • Seats: {b.seats.join(', ')}</p>
                  <p className="text-xs font-bold text-[#F5B942]">Paid ₹{b.totalAmount}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setTicketModal(b)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold"
                >
                  View Ticket
                </button>
                <button
                  onClick={() => { downloadPrintableTicket(b); addToast('Ticket downloaded!', 'success'); }}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </button>
                {b.status === 'Upcoming' && (
                  <button
                    onClick={() => setCancelId(b.id)}
                    className="px-4 py-2 rounded-xl bg-[#EF4444]/15 hover:bg-[#EF4444] text-[#EF4444] hover:text-white text-xs font-semibold transition"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Ticket Preview Modal */}
      {ticketModal && (
        <div className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setTicketModal(null)}>
          <div className="bg-[#181824] border border-white/15 rounded-2xl max-w-md w-full p-6 text-center space-y-4" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <span className="font-heading font-bold text-sm text-[#E50936]">CINEMAX E-TICKET</span>
              <button onClick={() => setTicketModal(null)} className="text-[#A1A1AA] hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <h3 className="font-heading font-bold text-xl text-white">{ticketModal.movieTitle}</h3>
            <p className="text-xs text-[#A1A1AA]">{ticketModal.cinemaName} • {ticketModal.date} • {ticketModal.showtime}</p>
            <div className="py-2"><QRCodeSVG value={ticketModal.id} size={130} /></div>
            <p className="font-mono text-sm font-bold text-[#F5B942]">{ticketModal.id}</p>
            <p className="text-xs text-white">Seats: <strong>{ticketModal.seats.join(', ')}</strong> ({ticketModal.category})</p>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(cancelId)}
        title="Cancel Booking?"
        message="Are you sure you want to cancel this booking? A simulated refund will be initiated."
        confirmLabel="Yes, Cancel Booking"
        danger
        onCancel={() => setCancelId(null)}
        onConfirm={() => {
          cancelBooking(cancelId);
          setCancelId(null);
          addToast('Booking cancelled successfully', 'info');
        }}
      />
    </div>
  );
}

// ============================================================================
// 15. PAGE 11: USER PROFILE PAGE
// ============================================================================

function ProfilePage() {
  const { user, setUser, watchlist, navigate, logout, addToast, setTrailerMovie, startBookingFlow } = useContext(AppContext);
  const [tab, setTab] = useState('profile');
  const [name, setName] = useState(user?.name || 'Aarav Sharma');
  const [email, setEmail] = useState(user?.email || 'aarav@cinemax.in');
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [favGenres, setFavGenres] = useState(user?.favGenres || ['Sci-Fi', 'Action']);
  const [notifPrefs, setNotifPrefs] = useState({ releases: true, offers: true, reminders: true });

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <User className="w-12 h-12 text-[#E50936] mx-auto" />
        <h2 className="font-heading font-bold text-2xl text-white">Sign in to view your profile</h2>
        <button onClick={() => navigate('login')} className="px-6 py-3 rounded-xl bg-[#E50936] text-white font-semibold text-sm">
          Go to Login
        </button>
      </div>
    );
  }

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setUser({ ...user, name, email, phone, favGenres });
    addToast('Profile updated successfully!', 'success');
  };

  const toggleGenre = (g) => {
    setFavGenres(prev => prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]);
  };

  const watchlistMovies = MOVIES.filter(m => watchlist.includes(m.id));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-[#181824] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#E50936] to-[#F5B942] flex items-center justify-center text-2xl font-bold text-white">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="font-heading font-bold text-2xl text-white">{user.name}</h1>
            <p className="text-xs text-[#A1A1AA]">{user.email} • {user.phone}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate('bookings')} className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold">
            My Bookings
          </button>
          <button onClick={() => { logout(); navigate('home'); }} className="px-4 py-2 rounded-xl bg-[#EF4444]/15 text-[#EF4444] text-xs font-semibold">
            Logout
          </button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-white/10 pb-3 overflow-x-auto">
        {[
          { id: 'profile', label: 'Edit Profile' },
          { id: 'watchlist', label: `Watchlist (${watchlistMovies.length})` },
          { id: 'prefs', label: 'Preferences & Security' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold shrink-0 ${
              tab === t.id ? 'bg-[#E50936] text-white' : 'bg-[#181824] text-[#A1A1AA] hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <form onSubmit={handleSaveProfile} className="bg-[#181824] border border-white/10 rounded-2xl p-6 space-y-5 max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#A1A1AA] block mb-1.5">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white" />
            </div>
            <div>
              <label className="text-xs text-[#A1A1AA] block mb-1.5">Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white" />
            </div>
            <div>
              <label className="text-xs text-[#A1A1AA] block mb-1.5">Phone Number</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white" />
            </div>
          </div>

          <div>
            <label className="text-xs text-[#A1A1AA] block mb-2">Favorite Genres</label>
            <div className="flex flex-wrap gap-2">
              {GENRES.map(g => (
                <button
                  key={g.name}
                  type="button"
                  onClick={() => toggleGenre(g.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    favGenres.includes(g.name) ? 'bg-[#E50936] border-[#E50936] text-white' : 'bg-[#20202D] border-white/10 text-[#A1A1AA]'
                  }`}
                >
                  {g.name}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white text-sm font-semibold">
            Save Changes
          </button>
        </form>
      )}

      {tab === 'watchlist' && (
        watchlistMovies.length === 0 ? (
          <div className="bg-[#181824] border border-white/10 rounded-2xl p-10 text-center text-sm text-[#A1A1AA]">
            Your watchlist is empty. Click the heart icon on any movie to save it here.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {watchlistMovies.map(m => (
              <MovieCard
                key={m.id}
                movie={m}
                onOpenDetails={(id) => navigate('movie-details', { movieId: id })}
                onBook={startBookingFlow}
                onTrailer={setTrailerMovie}
              />
            ))}
          </div>
        )
      )}

      {tab === 'prefs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#181824] border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="font-heading font-bold text-lg text-white">Notification Preferences</h3>
            {[
              { key: 'releases', label: 'New movie releases & IMAX pre-bookings' },
              { key: 'offers', label: 'Exclusive promo codes & bank discounts' },
              { key: 'reminders', label: 'Showtime reminders 2 hours before show' },
            ].map(item => (
              <label key={item.key} className="flex items-center justify-between gap-3 text-sm text-[#A1A1AA] cursor-pointer">
                <span>{item.label}</span>
                <input
                  type="checkbox"
                  checked={notifPrefs[item.key]}
                  onChange={e => {
                    setNotifPrefs(p => ({ ...p, [item.key]: e.target.checked }));
                    addToast('Preference updated', 'success');
                  }}
                  className="accent-[#E50936] w-4 h-4"
                />
              </label>
            ))}
          </div>

          <form
            onSubmit={e => { e.preventDefault(); addToast('Mock password updated!', 'success'); e.target.reset(); }}
            className="bg-[#181824] border border-white/10 rounded-2xl p-6 space-y-3"
          >
            <h3 className="font-heading font-bold text-lg text-white">Change Password (Mock)</h3>
            <input type="password" required placeholder="Current Password" className="w-full px-4 py-2.5 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white" />
            <input type="password" required placeholder="New Password" className="w-full px-4 py-2.5 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white" />
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#E50936] text-white text-sm font-semibold">
              Update Password
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 16. PAGE 12: LOGIN & REGISTRATION PAGE
// ============================================================================

function AuthPage() {
  const { setUser, navigate, addToast } = useContext(AppContext);
  const [mode, setMode] = useState('login');
  const [showPass, setShowPass] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('aarav@cinemax.in');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [password, setPassword] = useState('password123');
  const [terms, setTerms] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'register' && !terms) {
      addToast('Please accept the Terms & Conditions', 'error');
      return;
    }
    setUser({
      name: mode === 'register' ? name || 'Cinema Lover' : 'Aarav Sharma',
      email,
      phone,
      favGenres: ['Sci-Fi', 'Action']
    });
    addToast(mode === 'login' ? 'Welcome back to CINEMAX!' : 'Account created successfully!', 'success');
    navigate('home');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-[#181824] border border-white/10 rounded-3xl p-7 shadow-2xl space-y-6">
        <div className="text-center">
          <h1 className="font-heading font-extrabold text-2xl text-white">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1">Mock prototype authentication for local demo</p>
        </div>

        <div className="grid grid-cols-2 bg-[#20202D] p-1 rounded-xl">
          <button onClick={() => setMode('login')} className={`py-2 rounded-lg text-xs font-semibold ${mode === 'login' ? 'bg-[#E50936] text-white' : 'text-[#A1A1AA]'}`}>
            Login
          </button>
          <button onClick={() => setMode('register')} className={`py-2 rounded-lg text-xs font-semibold ${mode === 'register' ? 'bg-[#E50936] text-white' : 'text-[#A1A1AA]'}`}>
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white focus:border-[#E50936] focus:outline-none"
            />
          )}
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white focus:border-[#E50936] focus:outline-none"
          />
          {mode === 'register' && (
            <input
              type="tel"
              required
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="Mobile Number"
              className="w-full px-4 py-3 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white focus:border-[#E50936] focus:outline-none"
            />
          )}
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white focus:border-[#E50936] focus:outline-none pr-11"
            />
            <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]">
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {mode === 'register' && (
            <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              <input type="checkbox" checked={terms} onChange={e => setTerms(e.target.checked)} className="accent-[#E50936]" />
              I accept the CINEMAX Terms & Privacy Policy
            </label>
          )}

          <button type="submit" className="w-full py-3.5 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white font-semibold text-sm transition">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 17. PAGES 13, 14, 15: SEARCH RESULTS, OFFERS, SUPPORT/ABOUT
// ============================================================================

function SearchResultsPage() {
  const { pageParams, navigate, recentSearches, setTrailerMovie, startBookingFlow } = useContext(AppContext);
  const [query, setQuery] = useState(pageParams?.query || '');

  useEffect(() => {
    if (pageParams?.query !== undefined) setQuery(pageParams.query);
  }, [pageParams]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOVIES;
    return MOVIES.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.language.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.genres.some(g => g.toLowerCase().includes(q)) ||
      m.cast.some(c => c.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-4">
        <h1 className="font-heading font-bold text-3xl text-white">Search Movies</h1>
        <div className="relative max-w-2xl">
          <Search className="w-5 h-5 text-[#A1A1AA] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by title, actor, director, genre, or language..."
            className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-[#181824] border border-white/10 text-sm text-white focus:border-[#E50936] focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {recentSearches.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#71717A]">Recent:</span>
            {recentSearches.map(s => (
              <button key={s} onClick={() => setQuery(s)} className="px-3 py-1 rounded-full bg-[#20202D] text-xs text-[#A1A1AA] hover:text-white">
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {results.length === 0 ? (
        <div className="bg-[#181824] border border-white/10 rounded-2xl p-12 text-center">
          <Search className="w-10 h-10 text-[#71717A] mx-auto mb-3" />
          <h3 className="font-heading font-bold text-lg text-white">No results for "{query}"</h3>
          <p className="text-sm text-[#A1A1AA] mt-1">Try searching for "Sci-Fi", "Hindi", "Solaris", or "IMAX".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map(m => (
            <MovieCard
              key={m.id}
              movie={m}
              onOpenDetails={(id) => navigate('movie-details', { movieId: id })}
              onBook={startBookingFlow}
              onTrailer={setTrailerMovie}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function OffersPage() {
  const { addToast, navigate } = useContext(AppContext);
  const [cat, setCat] = useState('All');
  const categories = ['All', 'Instant Discount', 'Bank Offers', 'Wallet & UPI', 'New User'];

  const list = OFFERS.filter(o => cat === 'All' || o.category === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white">Offers & Promo Codes</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">Copy any active code and apply it at checkout</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border ${
              cat === c ? 'bg-[#E50936] border-[#E50936] text-white' : 'bg-[#181824] border-white/10 text-[#A1A1AA]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map(offer => (
          <div key={offer.id} className={`p-6 rounded-2xl bg-gradient-to-br ${offer.gradient} border border-white/10 flex flex-col justify-between`}>
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-black/40 text-[#F5B942] text-xs font-bold mb-3">{offer.badge}</span>
              <h3 className="font-heading font-bold text-xl text-white">{offer.title}</h3>
              <p className="text-xs text-[#A1A1AA] mt-2">{offer.subtitle}</p>
            </div>
            <div className="mt-6 flex items-center justify-between gap-2 bg-black/35 rounded-xl p-2.5 border border-white/10">
              <code className="text-sm font-mono font-bold text-white pl-2">{offer.code}</code>
              <button
                disabled={!offer.active}
                onClick={() => {
                  navigator.clipboard?.writeText(offer.code).catch(() => {});
                  addToast(`Code ${offer.code} copied!`, 'success');
                  navigate('movies');
                }}
                className="px-3.5 py-1.5 rounded-lg bg-[#E50936] disabled:bg-zinc-700 text-white text-xs font-semibold"
              >
                {offer.active ? 'Copy & Book' : 'Expired'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SupportPage() {
  const { addToast } = useContext(AppContext);
  const [openFaq, setOpenFaq] = useState(0);
  const [msg, setMsg] = useState('');

  const faqs = [
    { q: 'How many seats can I book in a single transaction?', a: 'You can book up to 8 seats per booking across Platinum, Gold, and Silver categories.' },
    { q: 'Can I cancel my movie ticket?', a: 'Yes! Visit My Bookings and click Cancel on any upcoming showtime to initiate a simulated refund.' },
    { q: 'Which promo codes are currently active?', a: 'Use CINEMA10 for 10% off, MOVIE50 for ₹50 off, or FIRSTBOOK for ₹100 off on your booking summary page.' },
    { q: 'Do I need to print my ticket?', a: 'No printing required. Simply display the CINEMAX digital QR code from your confirmation screen or My Bookings.' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="bg-gradient-to-br from-[#181824] to-[#20202D] border border-white/10 rounded-3xl p-8">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">About CINEMAX & Support</h1>
        <p className="text-sm sm:text-base text-[#A1A1AA] mt-3 max-w-3xl leading-relaxed">
          CINEMAX is built for movie enthusiasts who demand effortless discovery, crystal-clear seating layouts, and instant digital ticketing across India’s top IMAX, 4DX, and Dolby Atmos theatres.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h2 className="font-heading font-bold text-2xl text-white mb-4">Frequently Asked Questions</h2>
          {faqs.map((f, idx) => (
            <div key={idx} className="bg-[#181824] border border-white/10 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-5 py-4 text-left flex items-center justify-between text-sm font-semibold text-white"
              >
                <span>{f.q}</span>
                <ChevronDown className={`w-4 h-4 text-[#A1A1AA] transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-xs text-[#A1A1AA] leading-relaxed">{f.a}</div>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={e => { e.preventDefault(); addToast('Support ticket submitted! We will reply shortly.', 'success'); setMsg(''); e.target.reset(); }}
          className="bg-[#181824] border border-white/10 rounded-2xl p-6 space-y-4 h-fit"
        >
          <h2 className="font-heading font-bold text-2xl text-white">Contact Support</h2>
          <input type="text" required placeholder="Your Name" className="w-full px-4 py-2.5 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white" />
          <input type="email" required placeholder="Your Email" className="w-full px-4 py-2.5 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white" />
          <textarea
            rows={4}
            required
            value={msg}
            onChange={e => setMsg(e.target.value)}
            placeholder="Describe your booking issue or question..."
            className="w-full px-4 py-2.5 rounded-xl bg-[#20202D] border border-white/10 text-sm text-white"
          />
          <button type="submit" className="w-full py-3 rounded-xl bg-[#E50936] hover:bg-rose-600 text-white text-sm font-semibold flex items-center justify-center gap-2">
            <Send className="w-4 h-4" /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 18. MAIN APP COMPONENT
// ============================================================================

export default function App() {
  const [selectedCity, setSelectedCity] = useLocalStorage('cmx_city', 'Pune');
  const [currentPage, setCurrentPage] = useState('home');
  const [pageParams, setPageParams] = useState({});
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [trailerMovie, setTrailerMovie] = useState(null);

  const [booking, setBooking] = useLocalStorage('cmx_booking', {
    movieId: 'mov-1',
    cinemaId: 'cin-p1',
    date: UPCOMING_DATES[0].iso,
    showtime: '07:30 PM',
    screen: 'Screen 1',
    format: 'IMAX',
    selectedSeats: [],
    couponCode: ''
  });

  const [bookings, setBookings] = useLocalStorage('cmx_bookings', INITIAL_BOOKINGS);
  const [lastCompletedBooking, setLastCompletedBooking] = useLocalStorage('cmx_last_booking', INITIAL_BOOKINGS[0]);
  const [user, setUser] = useLocalStorage('cmx_user', {
    name: 'Aarav Sharma',
    email: 'aarav@cinemax.in',
    phone: '+91 98765 43210',
    favGenres: ['Sci-Fi', 'Action']
  });
  const [watchlist, setWatchlist] = useLocalStorage('cmx_watchlist', ['mov-1', 'mov-3']);
  const [notifiedMovies, setNotifiedMovies] = useLocalStorage('cmx_notified', []);
  const [recentSearches, setRecentSearches] = useLocalStorage('cmx_searches', ['Solaris', 'IMAX', 'Hindi']);
  const [movieReviews, setMovieReviews] = useLocalStorage('cmx_reviews', {});
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  };

  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  const navigate = (page, params = {}) => {
    setCurrentPage(page);
    setPageParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startBookingFlow = (movieId) => {
    setBooking(prev => ({ ...prev, movieId, selectedSeats: [], couponCode: '' }));
    navigate('showtimes');
  };

  const selectShowtimeAndGo = (movieId, cinemaId, date, showtimeObj) => {
    setBooking({
      movieId,
      cinemaId,
      date,
      showtime: showtimeObj.time,
      screen: showtimeObj.screen,
      format: showtimeObj.format,
      selectedSeats: [],
      couponCode: ''
    });
    navigate('seats');
  };

  const completeBooking = (totalAmount) => {
    const movie = MOVIES.find(m => m.id === booking.movieId) || MOVIES[0];
    const cinema = CINEMAS.find(c => c.id === booking.cinemaId) || CINEMAS[0];
    const newBooking = {
      id: `CMX-${Math.floor(100000 + Math.random() * 900000)}`,
      movieId: movie.id,
      movieTitle: movie.title,
      moviePoster: movie.poster,
      cinemaName: cinema.name,
      cinemaAddress: cinema.address,
      city: selectedCity,
      date: booking.date,
      showtime: booking.showtime,
      screen: booking.screen || 'Screen 1',
      format: booking.format || 'IMAX',
      language: movie.language,
      seats: booking.selectedSeats.map(s => s.id),
      category: booking.selectedSeats[0]?.tier || 'Gold',
      totalAmount,
      status: 'Upcoming',
      bookedAt: new Date().toLocaleString()
    };
    setBookings(prev => [newBooking, ...prev]);
    setLastCompletedBooking(newBooking);
    setBooking(prev => ({ ...prev, selectedSeats: [], couponCode: '' }));
    addToast('Booking confirmed! Enjoy your movie.', 'success');
    navigate('confirmation');
  };

  const cancelBooking = (id) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'Cancelled' } : b));
  };

  const toggleWatchlist = (movieId) => {
    setWatchlist(prev => {
      const exists = prev.includes(movieId);
      addToast(exists ? 'Removed from Watchlist' : 'Added to Watchlist', 'info');
      return exists ? prev.filter(id => id !== movieId) : [...prev, movieId];
    });
  };

  const toggleNotify = (movieId) => {
    setNotifiedMovies(prev => {
      const exists = prev.includes(movieId);
      addToast(exists ? 'Release reminder removed' : 'We will notify you when bookings open!', 'success');
      return exists ? prev.filter(id => id !== movieId) : [...prev, movieId];
    });
  };

  const addRecentSearch = (term) => {
    setRecentSearches(prev => [term, ...prev.filter(x => x !== term)].slice(0, 6));
  };

  const addMovieReview = (movieId, review) => {
    setMovieReviews(prev => ({ ...prev, [movieId]: [review, ...(prev[movieId] || [])] }));
  };

  const logout = () => setUser(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage />;
      case 'movies': return <MoviesPage />;
      case 'movie-details': return <MovieDetailsPage />;
      case 'cinemas': return <CinemasPage />;
      case 'showtimes': return <ShowtimesPage />;
      case 'seats': return <SeatSelectionPage />;
      case 'summary': return <BookingSummaryPage />;
      case 'payment': return <PaymentPage />;
      case 'confirmation': return <BookingConfirmationPage />;
      case 'bookings': return <MyBookingsPage />;
      case 'profile': return <ProfilePage />;
      case 'login': return <AuthPage />;
      case 'search': return <SearchResultsPage />;
      case 'offers': return <OffersPage />;
      case 'support': return <SupportPage />;
      default: return <HomePage />;
    }
  };

  return (
    <AppContext.Provider
      value={{
        selectedCity, setSelectedCity, currentPage, pageParams, navigate,
        cityModalOpen, setCityModalOpen, trailerMovie, setTrailerMovie,
        booking, setBooking, bookings, lastCompletedBooking, completeBooking, cancelBooking,
        user, setUser, logout, watchlist, toggleWatchlist, notifiedMovies, toggleNotify,
        recentSearches, addRecentSearch, movieReviews, addMovieReview,
        startBookingFlow, selectShowtimeAndGo, addToast
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap');
        body {
          font-family: 'Inter', sans-serif;
          background-color: #09090F;
          color: #FFFFFF;
          overflow-x: hidden;
        }
        .font-heading {
          font-family: 'Poppins', sans-serif;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-out;
        }
      `}</style>

      <div className="min-h-screen bg-[#09090F] text-white flex flex-col">
        <Navbar />
        <main className="flex-1">{renderPage()}</main>
        <Footer />

        <CityModal
          isOpen={cityModalOpen}
          onClose={() => setCityModalOpen(false)}
          selectedCity={selectedCity}
          onSelectCity={(city) => {
            setSelectedCity(city);
            addToast(`Location set to ${city}`, 'info');
          }}
        />
        <TrailerModal movie={trailerMovie} onClose={() => setTrailerMovie(null)} />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </div>
    </AppContext.Provider>
  );
}