import { useState, useEffect } from "react";
import {
  motion,
  useAnimation,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { useRef } from "react";

interface FormData {
  name: string;
  phone: string;
  date: string;
  message: string;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  time: string;
  review: string;
  tags: string[];
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  isSignature: boolean;
  image: string;
}

interface GalleryItem {
  id: number;
  category: string;
  image: string;
  title: string;
}

const App = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    date: "",
    message: "",
  });

  const [activeGallery, setActiveGallery] = useState("All");
  const [activeReview, setActiveReview] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref);

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your reservation request! We will confirm shortly.");
    setFormData({ name: "", phone: "", date: "", message: "" });
  };

  const reviews: Review[] = [
    {
      id: 1,
      name: "Alexandra M.",
      rating: 5,
      time: "1 week ago",
      review:
        "Great spot for lunch and dinner with a relaxing atmosphere and great service. The steak was perfectly cooked.",
      tags: ["Steak", "Dinner", "Customer Service"],
    },
    {
      id: 2,
      name: "Thomas K.",
      rating: 5,
      time: "2 weeks ago",
      review:
        "Exceptional dining experience with professional and welcoming service. Perfect for our anniversary celebration.",
      tags: ["Hospitality", "Celebrations", "Fine Dining"],
    },
    {
      id: 3,
      name: "Sofia R.",
      rating: 4,
      time: "3 days ago",
      review:
        "Stylish and lively place, perfect for celebrations and birthdays. The atmosphere is incredible.",
      tags: ["Atmosphere", "Birthdays", "Vibe"],
    },
    {
      id: 4,
      name: "Michael J.",
      rating: 5,
      time: "1 month ago",
      review:
        "The best fine dining experience in Addis. Every detail was perfect, from service to food presentation.",
      tags: ["Premium", "Presentation", "Service"],
    },
    {
      id: 5,
      name: "Liya T.",
      rating: 5,
      time: "2 weeks ago",
      review:
        "Impeccable service and divine food. The wine pairing was exceptional. Will definitely return.",
      tags: ["Wine", "Service", "International"],
    },
    {
      id: 6,
      name: "David C.",
      rating: 4,
      time: "1 week ago",
      review:
        "Beautiful restaurant with elegant decor. Perfect for business dinners and special occasions.",
      tags: ["Business", "Elegant", "Decor"],
    },
  ];

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Premium Steak Tenderloin",
      description:
        "200g prime beef tenderloin with truffle butter, seasonal vegetables, and red wine reduction",
      price: "ETB 1,850",
      category: "Main Course",
      isSignature: true,
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      name: "Fish Gulash with Salad and Fries",
      description:
        "Fresh fish fillet in rich tomato sauce, served with mixed greens and hand-cut fries",
      price: "ETB 980",
      category: "Main Course",
      isSignature: false,
      image:
        "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 3,
      name: "Handcrafted Lasagna",
      description:
        "Traditional lasagna layered with premium cheese, bolognese sauce, and fresh herbs",
      price: "ETB 820",
      category: "Main Course",
      isSignature: false,
      image:
        "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 4,
      name: "Prime Sirloin Steak",
      description:
        "250g grass-fed sirloin with garlic butter, roasted potatoes, and grilled asparagus",
      price: "ETB 1,650",
      category: "Main Course",
      isSignature: true,
      image:
        "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 5,
      name: "Pesto Pasta",
      description:
        "Fresh pasta with homemade basil pesto, pine nuts, parmesan, and cherry tomatoes",
      price: "ETB 780",
      category: "Pasta",
      isSignature: false,
      image:
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 6,
      name: "Truffle Risotto",
      description:
        "Arborio rice with black truffle, parmesan cream, and wild mushrooms",
      price: "ETB 1,150",
      category: "Main Course",
      isSignature: true,
      image:
        "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 7,
      name: "Seafood Platter",
      description:
        "Selection of fresh seafood with lemon butter sauce and seasonal accompaniments",
      price: "ETB 2,200",
      category: "Specialty",
      isSignature: true,
      image:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 8,
      name: "Chocolate Soufflé",
      description:
        "Warm chocolate soufflé with vanilla bean ice cream and berry coulis",
      price: "ETB 420",
      category: "Dessert",
      isSignature: false,
      image:
        "https://images.unsplash.com/photo-1624353365286-3f8d62dadadf?w=800&auto=format&fit=crop&q=80",
    },
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      category: "Food & Drink",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=80",
      title: "Fine Dining Presentation",
    },
    {
      id: 2,
      category: "Vibe / Atmosphere",
      image:
        "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=600&auto=format&fit=crop&q=80",
      title: "Elegant Interior",
    },
    {
      id: 3,
      category: "Food & Drink",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80",
      title: "Gourmet Plating",
    },
    {
      id: 4,
      category: "Vibe / Atmosphere",
      image:
        "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&auto=format&fit=crop&q=80",
      title: "Premium Bar Area",
    },
    {
      id: 5,
      category: "Food & Drink",
      image:
        "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop&q=80",
      title: "Signature Dishes",
    },
    {
      id: 6,
      category: "Videos",
      image:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&auto=format&fit=crop&q=80",
      title: "Restaurant Tour",
    },
    {
      id: 7,
      category: "Food & Drink",
      image:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&auto=format&fit=crop&q=80",
      title: "Dessert Selection",
    },
    {
      id: 8,
      category: "Vibe / Atmosphere",
      image:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80",
      title: "Evening Ambiance",
    },
    {
      id: 9,
      category: "Videos",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=80",
      title: "Culinary Experience",
    },
    {
      id: 10,
      category: "Food & Drink",
      image:
        "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&auto=format&fit=crop&q=80",
      title: "Wine Selection",
    },
    {
      id: 11,
      category: "Vibe / Atmosphere",
      image:
        "https://images.unsplash.com/photo-1585518419759-7fe2e0fbf8a6?w=600&auto=format&fit=crop&q=80",
      title: "Private Dining",
    },
    {
      id: 12,
      category: "Videos",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=80",
      title: "Chef's Table",
    },
  ];

  const galleryCategories = [
    "All",
    "Food & Drink",
    "Vibe / Atmosphere",
    "Videos",
  ];
  const services = ["Dine-in", "Drive-through", "No-contact delivery"];

  const filteredGalleryItems =
    activeGallery === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeGallery);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#1A1A1A] text-[#F5F5F5]">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="bg-black/80 backdrop-blur-xl shadow-2xl fixed top-0 w-full z-50 border-b border-[#D4AF37]/20"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              className="flex items-center group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#F5D547] rounded-full flex items-center justify-center shadow-2xl">
                  <svg
                    className="w-6 h-6 text-black"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path
                      fillRule="evenodd"
                      d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <motion.div
                  className="absolute -inset-2 border border-[#D4AF37]/30 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </div>
              <div className="ml-4">
                <h1 className="text-xl font-bold text-white">
                  Golden Plate Restaurant
                </h1>
                <p className="text-xs text-[#D4AF37]">Bole | ቦሌ</p>
              </div>
            </motion.div>

            <div className="hidden lg:flex space-x-12">
              {["Home", "About", "Menu", "Gallery", "Reviews", "Contact"].map(
                (item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="relative text-[#F5F5F5] hover:text-[#D4AF37] font-light group"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -2 }}
                  >
                    <span className="text-sm tracking-wider">{item}</span>
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-[#D4AF37] to-[#F5D547] group-hover:w-full transition-all duration-300"></span>
                  </motion.a>
                ),
              )}
            </div>

            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="hidden md:block px-6 py-2 bg-gradient-to-r from-[#D4AF37] to-[#F5D547] text-black text-sm font-medium rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Book a Table
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden text-[#D4AF37]"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d={
                      isMenuOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  ></path>
                </svg>
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-4 overflow-hidden"
              >
                <div className="flex flex-col space-y-4 py-4 border-t border-[#D4AF37]/20">
                  {[
                    "Home",
                    "About",
                    "Menu",
                    "Gallery",
                    "Reviews",
                    "Contact",
                  ].map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      className="text-[#F5F5F5] hover:text-[#D4AF37] py-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item}
                    </a>
                  ))}
                  <button className="py-2 bg-gradient-to-r from-[#D4AF37] to-[#F5D547] text-black font-medium rounded-full">
                    Book a Table
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      >
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#2A2A2A] z-0"></div>

        {/* Parallax background image */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80')",
          }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        ></motion.div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>

        <div className="container mx-auto px-6 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-6xl mx-auto"
          >
            {/* Premium Rating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="inline-flex items-center space-x-3 bg-black/50 backdrop-blur-md px-8 py-3 rounded-full mb-12 border border-[#D4AF37]/20"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <motion.svg
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: i * 0.1, type: "spring" }}
                    className="w-6 h-6 text-[#D4AF37]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </div>
              <span className="text-white text-lg font-light">
                <span className="font-bold">4.7</span> • 708 Reviews
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-8"
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-light mb-4 tracking-tight">
                <span className="block text-white">Golden Plate</span>
                <span className="block text-3xl md:text-4xl lg:text-5xl text-[#D4AF37] font-light mt-6 tracking-widest">
                  Restaurant | Bole
                </span>
              </h1>
              <div className="mt-6">
                <p className="text-2xl md:text-3xl text-[#F5F5F5]/80 font-light tracking-wider">
                  ጎልደን ፕሌት ሬስቶራንት | ቦሌ
                </p>
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="text-xl md:text-2xl text-[#F5F5F5]/70 max-w-3xl mx-auto mb-16 font-light leading-relaxed tracking-wide"
            >
              Experience premium international dining in the heart of Addis
              Ababa
            </motion.p>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap justify-center gap-4 mb-16"
            >
              {services.map((service, index) => (
                <motion.span
                  key={service}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="px-6 py-3 bg-black/40 backdrop-blur-sm rounded-full text-[#F5F5F5] text-sm font-light border border-[#D4AF37]/10"
                >
                  {service}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-14 py-5 bg-gradient-to-r from-[#D4AF37] to-[#F5D547] text-black rounded-full font-medium text-lg overflow-hidden shadow-2xl"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                  View Menu
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#F5D547] to-[#D4AF37] transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-14 py-5 bg-transparent border border-[#D4AF37] text-[#D4AF37] rounded-full font-medium text-lg overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Book a Table
                </span>
                <div className="absolute inset-0 bg-[#D4AF37]/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-14 py-5 bg-transparent border border-[#F5F5F5]/30 text-[#F5F5F5] rounded-full font-medium text-lg overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                  Get Directions
                </span>
                <div className="absolute inset-0 bg-white/5 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
          >
            <div className="w-8 h-14 border border-[#D4AF37]/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-[#D4AF37] rounded-full mt-3 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-28 relative overflow-hidden bg-black">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
              <span className="text-[#D4AF37]">Premium</span> Dining Experience
            </h2>
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=800&auto=format&fit=crop&q=80"
                  alt="Golden Plate Restaurant Interior"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -right-6 bg-black/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-[#D4AF37]/20"
              >
                <div className="text-center">
                  <div className="text-4xl font-light text-[#D4AF37] mb-2">
                    4.7★
                  </div>
                  <div className="text-sm text-[#F5F5F5]/60">
                    708 Verified Reviews
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl font-light text-white mb-8 leading-tight">
                Welcome to <span className="text-[#D4AF37]">Excellence</span>
              </h3>
              <p className="text-lg text-[#F5F5F5]/70 mb-8 leading-relaxed tracking-wide">
                Golden Plate Restaurant redefines fine dining in Addis Ababa.
                Our commitment to culinary excellence, paired with impeccable
                service, creates unforgettable experiences for every guest.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-[#D4AF37]/10 p-4 rounded-full mr-6">
                    <svg
                      className="w-6 h-6 text-[#D4AF37]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-light text-white mb-2">
                      Stylish Atmosphere
                    </h4>
                    <p className="text-[#F5F5F5]/60">
                      Elegant decor perfect for celebrations and intimate
                      dinners
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#D4AF37]/10 p-4 rounded-full mr-6">
                    <svg
                      className="w-6 h-6 text-[#D4AF37]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-light text-white mb-2">
                      Professional Service
                    </h4>
                    <p className="text-[#F5F5F5]/60">
                      Attentive staff providing exceptional hospitality
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#D4AF37]/10 p-4 rounded-full mr-6">
                    <svg
                      className="w-6 h-6 text-[#D4AF37]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-light text-white mb-2">
                      International Cuisine
                    </h4>
                    <p className="text-[#F5F5F5]/60">
                      Premium steaks, seafood, and international specialties
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-[#D4AF37]/10">
                <p className="text-[#D4AF37] text-lg font-light">
                  Perfect for lunch, dinner, and special celebrations
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Highlights Section */}
      <section
        id="menu"
        className="py-28 bg-gradient-to-b from-black to-[#0A0A0A]"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
              Signature <span className="text-[#D4AF37]">Dishes</span>
            </h2>
            <p className="text-lg text-[#F5F5F5]/60 max-w-2xl mx-auto tracking-wide">
              Discover our carefully crafted selection of premium international
              cuisine
            </p>
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl hover:shadow-[0_0_50px_rgba(212,175,55,0.1)] transition-all duration-500 border border-[#D4AF37]/10"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {item.isSignature && (
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-2 rounded-full text-xs font-medium bg-gradient-to-r from-[#D4AF37] to-[#F5D547] text-black shadow-lg">
                        SIGNATURE
                      </span>
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full text-xs font-light bg-black/80 backdrop-blur-sm text-white">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-light text-white group-hover:text-[#D4AF37] transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-2xl font-light text-[#D4AF37]">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-[#F5F5F5]/60 text-sm mb-6 line-clamp-2 tracking-wide">
                    {item.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-3 rounded-lg text-sm font-light bg-gradient-to-r from-[#D4AF37]/20 to-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all"
                  >
                    Add to Order
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-16 py-5 bg-gradient-to-r from-[#D4AF37] to-[#F5D547] text-black text-lg font-medium rounded-full shadow-2xl hover:shadow-[0_0_40px_rgba(212,175,55,0.3)] transition-all"
            >
              View Full Menu
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-28 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-black to-[#1A1A1A]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-4 bg-black/60 backdrop-blur-md px-8 py-4 rounded-full border border-[#D4AF37]/20 mb-8">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-7 h-7 text-[#D4AF37]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div className="text-left">
                <div className="text-3xl font-light text-white">4.7</div>
                <div className="text-sm text-[#F5F5F5]/60">708 reviews</div>
              </div>
            </div>

            <h2 className="text-5xl md:text-6xl font-light text-white mb-8">
              Guest <span className="text-[#D4AF37]">Reviews</span>
            </h2>
            <p className="text-lg text-[#F5F5F5]/60 max-w-2xl mx-auto tracking-wide">
              See why our guests keep coming back for exceptional experiences
            </p>
          </motion.div>

          {/* Featured Review */}
          <div className="max-w-4xl mx-auto mb-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-black/40 backdrop-blur-md rounded-3xl p-12 border border-[#D4AF37]/20"
              >
                <div className="flex items-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#F5D547] rounded-full flex items-center justify-center text-black text-xl font-light shadow-lg mr-6">
                    {reviews[activeReview].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xl font-light text-white mb-1">
                      {reviews[activeReview].name}
                    </h4>
                    <div className="flex items-center">
                      {[...Array(reviews[activeReview].rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-[#D4AF37] mr-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="text-[#F5F5F5]/60 text-sm ml-3">
                        {reviews[activeReview].time}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mb-8">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {reviews[activeReview].tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-light bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-xl text-[#F5F5F5]/80 italic leading-relaxed tracking-wide">
                    "{reviews[activeReview].review}"
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Review Navigation */}
          <div className="flex justify-center items-center space-x-4">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveReview(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  activeReview === index
                    ? "bg-[#D4AF37] w-6"
                    : "bg-[#F5F5F5]/30 hover:bg-[#F5F5F5]/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="py-28 bg-gradient-to-b from-[#0A0A0A] to-black"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
              Gallery
            </h2>
            <p className="text-lg text-[#F5F5F5]/60 max-w-2xl mx-auto tracking-wide">
              Explore the Golden Plate experience through our visual journey
            </p>
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8"></div>
          </motion.div>

          {/* Gallery Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {galleryCategories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveGallery(category)}
                className={`px-8 py-3 rounded-full font-light tracking-wide transition-all duration-300 ${
                  activeGallery === category
                    ? "bg-gradient-to-r from-[#D4AF37] to-[#F5D547] text-black shadow-lg"
                    : "bg-black/40 text-[#F5F5F5] border border-[#D4AF37]/20 hover:border-[#D4AF37]"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredGalleryItems.slice(0, 8).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="group relative overflow-hidden rounded-xl shadow-2xl hover:shadow-[0_0_40px_rgba(212,175,55,0.2)] transition-all duration-500 cursor-pointer"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <p className="font-light text-white text-lg mb-1">
                      {item.title}
                    </p>
                    <p className="text-sm text-[#F5F5F5]/60">{item.category}</p>
                  </div>
                </div>
                {item.category === "Videos" && (
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <button className="text-[#D4AF37] hover:text-[#F5D547] font-light text-lg flex items-center justify-center mx-auto space-x-3 group">
              <span>View More</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-2 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Location & Directions */}
      <section className="py-28 bg-black">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
              Visit <span className="text-[#D4AF37]">Us</span>
            </h2>
            <p className="text-lg text-[#F5F5F5]/60 max-w-2xl mx-auto tracking-wide">
              Find us in the heart of Bole, Addis Ababa
            </p>
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="bg-black/40 backdrop-blur-sm rounded-3xl p-8 border border-[#D4AF37]/20">
                <h3 className="text-2xl font-light text-white mb-6">
                  Location Details
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-[#D4AF37]/10 p-3 rounded-full mr-4">
                      <svg
                        className="w-6 h-6 text-[#D4AF37]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-light text-white text-lg mb-2">
                        Address
                      </h4>
                      <p className="text-[#F5F5F5]/60">
                        Abssinia Building, Cameroon St, Addis Ababa
                      </p>
                      <p className="text-[#F5F5F5]/60 text-sm mt-1">
                        Located in: Impress Building, Bole Medhanialem
                      </p>
                      <p className="text-[#D4AF37] text-sm mt-2">
                        Plus Code: XQVR+R4, Addis Ababa
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-[#D4AF37]/10 p-3 rounded-full mr-4">
                      <svg
                        className="w-6 h-6 text-[#D4AF37]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-light text-white text-lg mb-2">
                        Opening Hours
                      </h4>
                      <p className="text-2xl font-light text-[#D4AF37]">
                        Open · Closes at 11:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-[#D4AF37]/10 p-3 rounded-full mr-4">
                      <svg
                        className="w-6 h-6 text-[#D4AF37]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-light text-white text-lg mb-2">
                        Phone Number
                      </h4>
                      <p className="text-3xl font-light text-white">
                        097 574 5252
                      </p>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#F5D547] text-black text-lg font-medium rounded-xl shadow-xl hover:shadow-2xl transition-all"
                >
                  Get Directions
                </motion.button>
              </div>
            </div>

            {/* Map Section */}
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37]/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63052.10682906398!2d38.71409754863281!3d8.9945234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85be3ac1c2ab%3A0x71ef593d8cda87f0!2zR29sZGVuIFBsYXRlIFJlc3RhdXJhbnQgfCBCb2xlIHwg4YyO4YiN4Yuw4YqVIOGNleGIjOGJtSDhiKzhiLXhibbhiKvhipXhibUgfCDhiabhiIw!5e0!3m2!1sen!2set!4v1770647449130!5m2!1sen!2set"
                width="600"
                height="450"
                loading="lazy"
                className="w-full h-full object-cover"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Reservation Section */}
      <section
        id="contact"
        className="py-28 bg-gradient-to-b from-[#0A0A0A] to-black"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Info */}
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-5xl md:text-6xl font-light text-white mb-8"
                >
                  Reserve <span className="text-[#D4AF37]">Your Table</span>
                </motion.h2>

                <div className="bg-black/40 backdrop-blur-sm rounded-3xl p-8 border border-[#D4AF37]/20 mb-8">
                  <h3 className="text-2xl font-light text-white mb-6">
                    Contact Information
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <p className="text-[#F5F5F5]/60 mb-2">Phone Number</p>
                      <p className="text-3xl font-light text-white">
                        097 574 5252
                      </p>
                    </div>
                    <div>
                      <p className="text-[#F5F5F5]/60 mb-2">Website</p>
                      <p className="text-xl font-light text-[#D4AF37]">
                        goldenplaterestaurant.net
                      </p>
                    </div>
                    <div>
                      <p className="text-[#F5F5F5]/60 mb-2">Email</p>
                      <p className="text-xl font-light text-white">
                        info@goldenplaterestaurant.net
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-3xl p-8 border border-[#D4AF37]/20">
                  <h4 className="text-xl font-light text-white mb-4">
                    Why Reserve With Us?
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-center text-[#F5F5F5]/60">
                      <svg
                        className="w-5 h-5 text-[#D4AF37] mr-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Priority seating for reserved guests
                    </li>
                    <li className="flex items-center text-[#F5F5F5]/60">
                      <svg
                        className="w-5 h-5 text-[#D4AF37] mr-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Special occasion arrangements
                    </li>
                    <li className="flex items-center text-[#F5F5F5]/60">
                      <svg
                        className="w-5 h-5 text-[#D4AF37] mr-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Personalized service
                    </li>
                  </ul>
                </div>
              </div>

              {/* Reservation Form */}
              <div>
                <div className="bg-black/40 backdrop-blur-sm rounded-3xl p-8 border border-[#D4AF37]/20">
                  <h3 className="text-2xl font-light text-white mb-6">
                    Make a Reservation
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-[#F5F5F5]/60 font-light mb-3">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-black/60 border border-[#F5F5F5]/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-white placeholder-[#F5F5F5]/40 transition-all"
                        placeholder="Your full name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[#F5F5F5]/60 font-light mb-3">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-black/60 border border-[#F5F5F5]/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-white placeholder-[#F5F5F5]/40 transition-all"
                        placeholder="Your phone number"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[#F5F5F5]/60 font-light mb-3">
                        Date & Time
                      </label>
                      <input
                        type="datetime-local"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 bg-black/60 border border-[#F5F5F5]/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-white placeholder-[#F5F5F5]/40 transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[#F5F5F5]/60 font-light mb-3">
                        Special Requests
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-6 py-4 bg-black/60 border border-[#F5F5F5]/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-white placeholder-[#F5F5F5]/40 transition-all resize-none"
                        placeholder="Any special requests or occasion details"
                      ></textarea>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#F5D547] text-black text-lg font-medium rounded-xl shadow-xl hover:shadow-2xl transition-all"
                    >
                      Reserve Now
                    </motion.button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-[#D4AF37]/10 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#F5D547] rounded-full flex items-center justify-center mr-4">
                  <svg
                    className="w-6 h-6 text-black"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path
                      fillRule="evenodd"
                      d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-light text-white">
                    Golden Plate Restaurant
                  </h2>
                  <p className="text-sm text-[#D4AF37]">Bole | ቦሌ</p>
                </div>
              </div>
              <p className="text-[#F5F5F5]/60 text-sm leading-relaxed tracking-wide">
                Premium international fine dining in the heart of Addis Ababa.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-light text-white mb-6">Contact</h3>
              <div className="space-y-4">
                <p className="text-[#F5F5F5]/60">097 574 5252</p>
                <p className="text-[#F5F5F5]/60">
                  info@goldenplaterestaurant.net
                </p>
                <p className="text-[#D4AF37] text-sm">
                  goldenplaterestaurant.net
                </p>
              </div>
            </div>

            {/* Address */}
            <div>
              <h3 className="text-lg font-light text-white mb-6">Address</h3>
              <div className="space-y-4">
                <p className="text-[#F5F5F5]/60 text-sm">
                  Abssinia Building, Cameroon St
                </p>
                <p className="text-[#F5F5F5]/60 text-sm">
                  Impress Building, Bole Medhanialem
                </p>
                <p className="text-[#F5F5F5]/60 text-sm">
                  Addis Ababa, Ethiopia
                </p>
              </div>
            </div>

            {/* Social & Hours */}
            <div>
              <h3 className="text-lg font-light text-white mb-6">
                Hours & Social
              </h3>
              <div className="space-y-4">
                <p className="text-[#F5F5F5]/60">Open · Closes 11:00 PM</p>
                <div className="flex space-x-4">
                  {["Instagram", "Facebook", "Twitter", "TripAdvisor"].map(
                    (social) => (
                      <div
                        key={social}
                        className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/10 flex items-center justify-center hover:bg-[#D4AF37]/10 transition-colors cursor-pointer"
                      >
                        <span className="text-[#F5F5F5]/60 text-sm">
                          {social.charAt(0)}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#D4AF37]/10 pt-8 text-center">
            <p className="text-[#F5F5F5]/40 text-sm tracking-wide">
              © {new Date().getFullYear()} Golden Plate Restaurant | Bole. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
