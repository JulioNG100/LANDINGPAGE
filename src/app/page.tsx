"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, Star, ChevronRight, Sparkles, Shield, Truck, Clock, CheckCircle, Award, Users, Calendar, ChevronDown, MapPin, Check, DollarSign, Crown } from "lucide-react";

const navItems = ["Home", "Services", "Gallery", "Testimonials", "Contact"];

const services = [
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "Premium Detail",
    description: "Complete interior and exterior detailing with paint correction and ceramic coating application.",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Ceramic Coating",
    description: "Long-lasting paint protection with hydrophobic properties and incredible gloss enhancement.",
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: "Mobile Service",
    description: "We come to you! Professional detailing at your home or office for ultimate convenience.",
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Express Detail",
    description: "Quick turnaround service perfect for maintaining your vehicle's pristine appearance.",
  },
];

const whyChooseUs = [
  {
    icon: <CheckCircle className="w-12 h-12" />,
    title: "10+ Years Expertise",
    description: "Professional detailing experience with hundreds of satisfied customers.",
  },
  {
    icon: <Sparkles className="w-12 h-12" />,
    title: "Eco-Friendly Products",
    description: "Premium biodegradable products that are safe for your vehicle and the environment.",
  },
  {
    icon: <Truck className="w-12 h-12" />,
    title: "Mobile Detailing",
    description: "Convenient service at your location - we bring the detailing shop to you.",
  },
];

const testimonials = [
  {
    name: "Michael Rodriguez",
    rating: 5,
    text: "Absolutely incredible work! My black Mercedes has never looked better. The ceramic coating is worth every penny.",
  },
  {
    name: "Sarah Thompson",
    rating: 5,
    text: "Professional, punctual, and the attention to detail is unmatched. Blackbeard Detailing transformed my SUV!",
  },
  {
    name: "David Chen",
    rating: 5,
    text: "Mobile service is a game-changer. They detailed my Tesla at my office and it looks brand new. Highly recommend!",
  },
];

const galleryImages = [
  {
    id: 1,
    before: "Before Detail",
    after: "After Detail",
    category: "exterior",
    description: "Complete exterior transformation with paint correction"
  },
  {
    id: 2,
    before: "Paint Correction",
    after: "Final Result",
    category: "correction",
    description: "Swirl removal and high-gloss finish"
  },
  {
    id: 3,
    before: "Interior Deep Clean",
    after: "Like New Interior",
    category: "interior",
    description: "Deep cleaning and leather conditioning"
  },
  {
    id: 4,
    before: "Ceramic Coating",
    after: "Hydrophobic Test",
    category: "ceramic",
    description: "Professional ceramic coating application"
  },
];

const pricingTiers = [
  {
    name: "Express Detail",
    price: "$149",
    period: "per service",
    description: "Perfect for regular maintenance",
    features: [
      "Exterior wash & dry",
      "Interior vacuum & wipe",
      "Window cleaning",
      "Tire dressing",
      "1-2 hour service"
    ],
    icon: <Clock className="w-6 h-6" />,
    popular: false
  },
  {
    name: "Premium Detail",
    price: "$299",
    period: "per service",
    description: "Our most popular package",
    features: [
      "Complete exterior detail",
      "Interior deep clean",
      "Paint enhancement",
      "Leather conditioning",
      "Engine bay cleaning",
      "3-4 hour service"
    ],
    icon: <Star className="w-6 h-6" />,
    popular: true
  },
  {
    name: "Ultimate Detail",
    price: "$499",
    period: "per service",
    description: "Complete transformation",
    features: [
      "Paint correction",
      "Ceramic coating",
      "Complete interior restoration",
      "Headlight restoration",
      "Odor elimination",
      "5-6 hour service"
    ],
    icon: <Crown className="w-6 h-6" />,
    popular: false
  }
];

const stats = [
  { number: "500+", label: "Cars Detailed", icon: <Shield className="w-6 h-6" />, description: "and counting" },
  { number: "10+", label: "Years Experience", icon: <Award className="w-6 h-6" />, description: "in the industry" },
  { number: "98%", label: "Customer Satisfaction", icon: <Users className="w-6 h-6" />, description: "guaranteed" },
  { number: "24/7", label: "Mobile Service", icon: <Truck className="w-6 h-6" />, description: "available" },
];

const faqs = [
  {
    question: "How long does a typical detailing service take?",
    answer: "Our Express Detail takes 1-2 hours, Premium Detail takes 3-4 hours, and Ultimate Detail takes 5-6 hours. Mobile services may require additional time for setup."
  },
  {
    question: "Do you offer mobile detailing services?",
    answer: "Yes! We offer fully mobile detailing services. We bring all our professional equipment and products to your location - home, office, or anywhere convenient for you."
  },
  {
    question: "What type of products do you use?",
    answer: "We use only premium, eco-friendly detailing products that are safe for your vehicle and the environment. All our products are biodegradable and professionally formulated."
  },
  {
    question: "How often should I detail my car?",
    answer: "We recommend detailing your car every 3-4 months for optimal protection and appearance. However, this can vary based on your driving conditions and personal preferences."
  },
  {
    question: "Do you offer any warranties or guarantees?",
    answer: "Yes! We stand behind our work with a 100% satisfaction guarantee. Ceramic coatings come with manufacturer warranties ranging from 1-5 years depending on the product."
  }
];

const liveActivities = [
  { name: "Michael R.", service: "Premium Detail", location: "Downtown", time: "2 mins ago" },
  { name: "Sarah K.", service: "Express Detail", location: "Westside", time: "15 mins ago" },
  { name: "David L.", service: "Ultimate Detail", location: "North District", time: "32 mins ago" },
  { name: "Emily T.", service: "Ceramic Coating", location: "East End", time: "1 hour ago" },
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [activeGalleryTab, setActiveGalleryTab] = useState("all");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [currentActivity, setCurrentActivity] = useState(0);
  const [availableSpots, setAvailableSpots] = useState(3);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });
  const { scrollY } = useScroll();

  const heroY = useTransform(scrollY, [0, 500], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    const activityInterval = setInterval(() => {
      setCurrentActivity((prev) => (prev + 1) % liveActivities.length);
    }, 8000);

    const spotsInterval = setInterval(() => {
      setAvailableSpots((prev) => {
        const newSpots = Math.max(1, prev + Math.floor(Math.random() * 3) - 1);
        return newSpots;
      });
    }, 15000);

    return () => {
      clearInterval(testimonialInterval);
      clearInterval(activityInterval);
      clearInterval(spotsInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-gray-800"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              className="text-2xl font-bold neon-glow"
              whileHover={{ scale: 1.05 }}
            >
              Blackbeard Detailing
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-gray-300 hover:text-neonOrange transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-neonOrange"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-4 space-y-2"
              >
                {navItems.map((item) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2 text-gray-300 hover:text-neonOrange transition-colors duration-300"
                    whileHover={{ x: 10 }}
                  >
                    {item}
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="text-center z-10 px-4"
        >
          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-6"
          >
            <span className="badge guarantee-badge flex items-center gap-1">
              <Shield className="w-3 h-3" />
              100% Satisfaction
            </span>
            <span className="badge badge-primary flex items-center gap-1">
              <Award className="w-3 h-3" />
              Certified Professional
            </span>
            <span className="urgency-badge flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Limited Time
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 neon-glow tracking-tight"
          >
            Transform Your
            <span className="gradient-text block">Ride</span>
            <br />
            <span className="text-white">with Blackbeard Detailing</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
          >
            Premium auto detailing for the discerning driver.
            <span className="neon-glow font-semibold"> Shine like a legend.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8"
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(255, 87, 34, 0.6)"
              }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg pulse-glow min-w-[180px]"
            >
              Book Your Detail
              <ChevronRight className="inline-block ml-2 w-5 h-5" />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-neonOrange text-neonOrange px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:bg-neonOrange hover:text-black min-w-[160px]"
            >
              View Gallery
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex items-center justify-center gap-6 text-sm text-gray-400"
          >
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span>500+ Happy Customers</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-neonOrange" />
              <span>Same Day Service</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Animated Background - Car Detailing Tools */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 120,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-10"
        >
          <svg width="500" height="500" viewBox="0 0 500 500" className="w-full h-full">
            {/* Center car silhouette */}
            <g className="neon-glow">
              {/* Car body */}
              <path
                d="M150 250 L180 220 L220 210 L280 210 L320 220 L350 250 L350 290 L330 310 L170 310 L150 290 Z"
                fill="none"
                stroke="#FF5722"
                strokeWidth="2"
              />
              {/* Wheels */}
              <circle cx="190" cy="310" r="20" fill="none" stroke="#FF5722" strokeWidth="2" />
              <circle cx="310" cy="310" r="20" fill="none" stroke="#FF5722" strokeWidth="2" />
              {/* Windows */}
              <path
                d="M190 230 L250 230 L250 280 L190 280 Z"
                fill="none"
                stroke="#FF5722"
                strokeWidth="1"
              />
              <path
                d="M250 230 L310 230 L310 280 L250 280 Z"
                fill="none"
                stroke="#FF5722"
                strokeWidth="1"
              />
            </g>

            {/* Orbiting detailing tools */}
            <g className="neon-glow">
              {/* Polish/wax circle */}
              <motion.circle
                cx="250"
                cy="150"
                r="180"
                fill="none"
                stroke="#FF5722"
                strokeWidth="1"
                strokeDasharray="5 5"
                animate={{
                  strokeDashoffset: [0, 10],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Sponge */}
              <motion.g
                animate={{
                  rotate: [0, 360],
                }}
                transformOrigin="250 250"
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <rect
                  x="430"
                  y="240"
                  width="20"
                  height="20"
                  rx="4"
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
                <path
                  d="M433 248 L437 252 M433 252 L437 248"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
              </motion.g>

              {/* Microfiber cloth */}
              <motion.g
                animate={{
                  rotate: [0, -360],
                }}
                transformOrigin="250 250"
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <rect
                  x="50"
                  y="240"
                  width="25"
                  height="25"
                  rx="3"
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
                <path
                  d="M55 245 L65 255 M55 250 L70 250 M55 255 L65 245"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
              </motion.g>

              {/* Vacuum cleaner */}
              <motion.g
                animate={{
                  rotate: [0, 360],
                }}
                transformOrigin="250 250"
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <circle cx="250" cy="80" r="8" fill="none" stroke="#FF5722" strokeWidth="1" />
                <path
                  d="M250 72 L250 68 M242 80 L238 80 M258 80 L262 80"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
                <path
                  d="M240 88 Q250 95 260 88"
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
              </motion.g>

              {/* Brush */}
              <motion.g
                animate={{
                  rotate: [0, -360],
                }}
                transformOrigin="250 250"
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <rect
                  x="240"
                  y="420"
                  width="20"
                  height="8"
                  rx="2"
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
                <path
                  d="M255 420 L265 415"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
              </motion.g>

              {/* Spray bottle */}
              <motion.g
                animate={{
                  rotate: [0, 360],
                }}
                transformOrigin="250 250"
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <rect
                  x="100"
                  y="380"
                  width="12"
                  height="25"
                  rx="3"
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
                <circle cx="106" cy="380" r="2" fill="#FF5722" />
                <path
                  d="M106 375 Q106 365 112 365"
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
                <path
                  d="M108 365 L104 370 M106 365 L106 370"
                  stroke="#FF5722"
                  strokeWidth="1"
                />
              </motion.g>
            </g>

            {/* Detailing sparkles */}
            {Array.from({ length: 8 }, (_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut"
                }}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" className="absolute">
                  <path
                    d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z"
                    fill="#FF5722"
                    className="neon-glow"
                  />
                </svg>
              </motion.div>
            ))}
          </svg>
        </motion.div>
      </section>

      {/* Live Activity Feed */}
      <section className="py-6 px-4 bg-black border-y border-neonOrange/20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6 min-h-[60px]"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
              </div>
              <div>
                <p className="text-sm text-gray-400">Live Activity</p>
                <motion.div
                  key={currentActivity}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center gap-2"
                >
                  <span className="neon-glow font-semibold">
                    {liveActivities[currentActivity].name}
                  </span>
                  <span className="text-gray-300">
                    just booked {liveActivities[currentActivity].service}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500 text-sm">
                    {liveActivities[currentActivity].location}
                  </span>
                </motion.div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center">
                <motion.div
                  key={availableSpots}
                  initial={{ scale: 1.2, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl font-bold text-red-400"
                >
                  {availableSpots}
                </motion.div>
                <p className="text-xs text-gray-400">spots left today</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-sm px-6 py-2"
              >
                Book Now
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="py-12 px-4 bg-black border-y border-neonOrange/20 shimmer">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-effect rounded-xl p-6"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="text-neonOrange floating">
                  <Award className="w-10 h-10" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-2xl font-bold gradient-text">Flash Sale!</h3>
                    <span className="urgency-badge">Only 48 Hours Left</span>
                  </div>
                  <p className="text-gray-300 text-lg">Get <span className="neon-glow font-bold text-xl">20% OFF</span> your first Premium Detail</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>127 customers claimed</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-neonOrange" />
                      <span>Limited availability</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary pulse-glow"
                >
                  Claim Offer Now
                  <ChevronRight className="inline-block ml-2 w-4 h-4" />
                </motion.button>
                <p className="text-xs text-gray-400 text-center">Save $60 instantly</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-16 px-4 border-b border-neonOrange/20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { icon: <Award className="w-8 h-8" />, title: "Certified Professional", desc: "Fully licensed & insured" },
              { icon: <Shield className="w-8 h-8" />, title: "Satisfaction Guaranteed", desc: "100% happiness promise" },
              { icon: <Users className="w-8 h-8" />, title: "5-Star Rated", desc: "500+ happy customers" },
              { icon: <Truck className="w-8 h-8" />, title: "Mobile Service", desc: "We come to you" }
            ].map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="text-neonOrange">{badge.icon}</div>
                <h4 className="font-bold text-white">{badge.title}</h4>
                <p className="text-sm text-gray-400">{badge.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-neonOrange mb-3 flex justify-center floating">{stat.icon}</div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                  className="text-3xl md:text-4xl font-black neon-glow mb-2"
                >
                  {stat.number}
                </motion.div>
                <p className="text-lg font-semibold text-white mb-1">{stat.label}</p>
                <p className="text-sm text-gray-400">{stat.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-black">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Our Services</h2>
            <p className="text-xl text-gray-300">Professional detailing solutions for every need</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{
                  y: -15,
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(255, 87, 34, 0.2)"
                }}
                className="card-dark text-center group hover-lift relative overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neonOrange/10 via-transparent to-neonOrange/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="text-neonOrange mb-4 flex justify-center group-hover:scale-110 transition-all duration-500 floating"
                  >
                    {service.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3 neon-glow group-hover:tracking-wider transition-all duration-300">{service.title}</h3>
                  <p className="text-gray-300 mb-4 group-hover:text-white transition-colors duration-300">{service.description}</p>
                  <div className="flex flex-col gap-3">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className="flex items-center justify-center gap-2 text-sm text-gray-400 group-hover:text-neonOrange transition-colors duration-300"
                    >
                      <Clock className="w-4 h-4" />
                      <span>Quick booking available</span>
                    </motion.div>
                    <motion.a
                      href="#contact"
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center text-neonOrange hover:text-neonOrangeHover transition-all duration-300 font-semibold group-hover:scale-105"
                    >
                      Get Quote <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.a>
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute -inset-px border border-neonOrange/50 rounded-lg pointer-events-none"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-black">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Transparent Pricing</h2>
            <p className="text-xl text-gray-300">Choose the perfect package for your vehicle</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto relative">
            {/* Price Calculator Tool */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-1"
            >
              <div className="card-dark p-6 h-fit">
                <h3 className="text-xl font-bold neon-glow mb-4 flex items-center">
                  <DollarSign className="mr-2 w-5 h-5" />
                  Quick Quote
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Vehicle Type
                    </label>
                    <select className="input text-sm">
                      <option>Sedan</option>
                      <option>SUV</option>
                      <option>Truck</option>
                      <option>Sports Car</option>
                      <option>Van</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Service Type
                    </label>
                    <select className="input text-sm">
                      <option>Express Detail</option>
                      <option>Premium Detail</option>
                      <option>Ultimate Detail</option>
                      <option>Add Ceramic Coating</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Condition
                    </label>
                    <select className="input text-sm">
                      <option>Good Maintenance</option>
                      <option>Needs Some Work</option>
                      <option>Heavy Detailing Needed</option>
                    </select>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="pt-4 border-t border-gray-800"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-400">Estimated Price:</span>
                      <span className="text-2xl font-bold neon-glow">$299</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>Save ~$60 with our special</span>
                      <span className="badge badge-primary">Instant</span>
                    </div>
                  </motion.div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-primary text-sm mt-4"
                  >
                    Get Exact Quote
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Pricing Cards Container */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Service comparison hint */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -top-12 left-1/2 transform -translate-x-1/2"
            >
              <div className="service-comparison py-2 px-4 rounded-full text-sm text-gray-300">
                <span className="neon-glow font-semibold">Compare all features →</span>
              </div>
            </motion.div>
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`relative ${
                  tier.popular
                    ? "border-2 border-neonOrange scale-105"
                    : "border border-gray-800"
                } rounded-xl p-8 bg-black transition-all duration-300`}
              >

                <div className="flex items-center justify-between mb-4">
                  <div className="text-neonOrange">{tier.icon}</div>
                  {tier.popular && (
                    <div className="flex items-center gap-1 badge badge-primary pulse-glow">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-xs font-semibold">Popular</span>
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                <p className="text-gray-400 mb-6">{tier.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-black text-white">{tier.price}</span>
                  <span className="text-gray-400 ml-2">{tier.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <Check className="w-5 h-5 text-neonOrange flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    tier.popular
                      ? "bg-neonOrange text-black hover:bg-neonOrangeHover"
                      : "border border-neonOrange text-neonOrange hover:bg-neonOrange hover:text-black"
                  }`}
                >
                  Book Now
                </motion.button>
              </motion.div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Why Choose Blackbeard</h2>
            <p className="text-xl text-gray-300">Experience the difference that expertise makes</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.5
                  }}
                  className="text-neonOrange mb-4 flex justify-center"
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-2xl font-bold mb-3 neon-glow">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 bg-black">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Our Work</h2>
            <p className="text-xl text-gray-300">See the transformation for yourself</p>
          </motion.div>

          {/* Gallery Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { id: "all", label: "All Work" },
              { id: "exterior", label: "Exterior" },
              { id: "interior", label: "Interior" },
              { id: "correction", label: "Paint Correction" },
              { id: "ceramic", label: "Ceramic Coating" }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveGalleryTab(tab.id)}
                className={`tabs-trigger ${
                  activeGalleryTab === tab.id ? "tabs-trigger-active" : ""
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages
              .filter(image => activeGalleryTab === "all" || image.category === activeGalleryTab)
              .map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(255, 87, 34, 0.3)"
                }}
                className="relative overflow-hidden rounded-lg card-dark cursor-pointer group"
              >
                <div className="aspect-square bg-gradient-to-br from-gray-900 to-black flex flex-col items-center justify-center p-4 relative">
                  {/* Before State */}
                  <div className="absolute top-2 left-2 badge badge-secondary text-xs">
                    BEFORE
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-800 rounded-lg mx-auto mb-3 flex items-center justify-center">
                      <span className="text-2xl">🚗</span>
                    </div>
                    <div className="bg-gray-800 rounded px-3 py-1 mb-2">
                      <p className="text-xs text-gray-400">{image.before}</p>
                    </div>
                    <div className="flex items-center justify-center text-neonOrange text-xs mb-2">
                      <ChevronDown className="w-4 h-4 animate-bounce" />
                    </div>
                  </div>

                  {/* After State */}
                  <div className="absolute bottom-2 right-2 badge badge-primary text-xs">
                    AFTER
                  </div>
                  <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-16 h-16 bg-gradient-to-br from-neonOrange/20 to-transparent rounded-lg mx-auto mb-3 flex items-center justify-center ring-2 ring-neonOrange/50">
                      <span className="text-2xl">✨</span>
                    </div>
                    <div className="bg-gradient-to-r from-neonOrange/20 to-transparent rounded px-3 py-1 mb-2">
                      <p className="text-xs text-white font-semibold">{image.after}</p>
                    </div>
                    <p className="text-xs text-gray-300 text-center">{image.description}</p>
                  </div>

                  <span className="absolute top-2 right-2 badge badge-primary text-xs">
                    {image.category}
                  </span>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/95 to-transparent flex items-end p-4"
                >
                  <div className="w-full">
                    <p className="text-white font-bold text-sm mb-1">View Full Transformation</p>
                    <div className="flex items-center gap-1 text-xs text-gray-300">
                      <Clock className="w-3 h-3" />
                      <span>{image.category} • {image.id % 3 + 2} hours</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-black">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Customer Reviews</h2>
            <p className="text-xl text-gray-300">What our clients say about us</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="card-dark text-center"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-neonOrange fill-current" />
                  ))}
                </div>
                <p className="text-xl text-gray-300 mb-6 italic">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <p className="text-lg font-bold neon-glow">
                  {testimonials[currentTestimonial].name}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    index === currentTestimonial ? "bg-neonOrange" : "bg-gray-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-300">Everything you need to know about our services</p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-dark"
              >
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="accordion-trigger w-full"
                >
                  <span className="text-left font-semibold text-white">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-neonOrange"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </motion.button>
                <AnimatePresence>
                  {expandedFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="accordion-content"
                    >
                      <div className="pb-4 text-gray-300">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Service Area Section */}
      <section id="contact" className="py-20 px-4 bg-black">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-6">
              Ready to Make Your Car Legendary?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied customers who trust Blackbeard Detailing for premium automotive care.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="card-dark p-8"
            >
              <h3 className="text-2xl font-bold neon-glow mb-6">Get a Free Quote</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      className="input"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      className="input"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="input"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Service Type
                    </label>
                    <select
                      className="input"
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                    >
                      <option value="">Select a service</option>
                      <option value="express">Express Detail</option>
                      <option value="premium">Premium Detail</option>
                      <option value="ultimate">Ultimate Detail</option>
                      <option value="ceramic">Ceramic Coating</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    className="input resize-none"
                    rows={4}
                    placeholder="Tell us about your vehicle and detailing needs..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full btn-primary"
                >
                  Send Message
                  <ChevronRight className="inline-block ml-2 w-4 h-4" />
                </motion.button>
              </form>
            </motion.div>

            {/* Service Area & Quick Contact */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Booking Availability Calendar */}
              <div className="card-dark p-8">
                <h3 className="text-2xl font-bold neon-glow mb-6 flex items-center">
                  <Calendar className="mr-2 w-6 h-6" />
                  Availability
                </h3>
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm text-gray-400">Today, {new Date().toLocaleDateString()}</span>
                    <span className="text-xs badge badge-primary">Live</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                      <div key={i} className="text-gray-400 py-1">{day}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {Array.from({ length: 31 }, (_, i) => (
                      <div
                        key={i}
                        className={`aspect-square flex items-center justify-center text-xs rounded cursor-pointer transition-all duration-200 ${
                          i === new Date().getDate() - 1
                            ? 'bg-neonOrange text-black font-bold'
                            : i < new Date().getDate() - 1
                            ? 'text-gray-600 cursor-not-allowed'
                            : [5, 12, 19, 26].includes(i)
                            ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                            : 'text-gray-300 hover:bg-gray-800'
                        }`}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-400">Limited spots</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-neonOrange rounded-full"></div>
                    <span className="text-gray-400">Today</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <span className="text-gray-400">Unavailable</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary text-sm mt-4"
                >
                  Select Date & Book
                </motion.button>
              </div>

              {/* Service Area Map */}
              <div className="card-dark p-8">
                <h3 className="text-2xl font-bold neon-glow mb-6 flex items-center">
                  <MapPin className="mr-2 w-6 h-6" />
                  Service Area
                </h3>
                <div className="aspect-video bg-black border border-gray-900 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-neonOrange mx-auto mb-2" />
                    <p className="text-gray-400">Interactive Service Map</p>
                    <p className="text-sm text-gray-500">Serving Greater Metropolitan Area</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-neonOrange rounded-full"></div>
                    <span className="text-gray-300">City Center</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-neonOrange rounded-full"></div>
                    <span className="text-gray-300">North District</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-neonOrange rounded-full"></div>
                    <span className="text-gray-300">South District</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-neonOrange rounded-full"></div>
                    <span className="text-gray-300">East District</span>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="card-dark p-8">
                <h3 className="text-2xl font-bold neon-glow mb-6">Quick Contact</h3>
                <div className="space-y-4">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="tel:+1234567890"
                    className="flex items-center gap-4 p-4 rounded-lg border border-gray-800 hover:border-neonOrange transition-colors"
                  >
                    <div className="text-neonOrange">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Call Us</p>
                      <p className="text-gray-400">(555) 123-4567</p>
                    </div>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="mailto:info@blackbearddetailing.com"
                    className="flex items-center gap-4 p-4 rounded-lg border border-gray-800 hover:border-neonOrange transition-colors"
                  >
                    <div className="text-neonOrange">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Email Us</p>
                      <p className="text-gray-400">info@blackbearddetailing.com</p>
                    </div>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="#"
                    className="flex items-center gap-4 p-4 rounded-lg border border-gray-800 hover:border-neonOrange transition-colors"
                  >
                    <div className="text-neonOrange">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Book Online</p>
                      <p className="text-gray-400">Schedule your appointment</p>
                    </div>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-neonOrange/20">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="neon-glow text-xl font-bold mb-4"
          >
            Blackbeard Detailing
          </motion.div>
          <p className="text-gray-400">
            © 2024 Blackbeard Detailing. All rights reserved.
          </p>
          <div className="flex justify-center space-x-4 mt-4">
            <a href="tel:+1234567890" className="text-neonOrange hover:text-neonOrangeHover">
              <Phone className="w-5 h-5" />
            </a>
            <a href="mailto:info@blackbearddetailing.com" className="text-neonOrange hover:text-neonOrangeHover">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}