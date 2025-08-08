import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Globe, Award, Users, Settings, Mail, Phone, MapPin, Instagram, Star, Menu, X } from 'lucide-react';
import './App.css';

// Import images
import heroImage1 from './assets/new_hero_4k_1.webp';
import heroImage2 from './assets/new_hero_4k_2.webp';
import heroImage3 from './assets/new_hero_4k_3.webp';
import italianDoor from './assets/italian_door_1.jpg';
import turkishDoor from './assets/turkish_door_1.webp';
import portfolioImage1 from './assets/featured_listing_1.webp';
import portfolioImage2 from './assets/featured_listing_2.webp';
import portfolioImage3 from './assets/featured_listing_3.webp';
import parallaxBg1 from './assets/hero_image_4.webp';

function App() {
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [backgroundZoom, setBackgroundZoom] = useState(100);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const heroImages = [heroImage1, heroImage2, heroImage3];
  const mobileMenuRef = useRef(null);

  const doorCategories = [
    { name: 'Italian Doors', image: italianDoor, description: 'Elegant craftsmanship from Italy' },
    { name: 'American Doors', image: heroImage3, description: 'Modern designs from America' },
    { name: 'Turkish Doors', image: turkishDoor, description: 'Traditional artistry from Turkey' },
    { name: 'German Doors', image: heroImage1, description: 'Precision engineering from Germany' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById("home");
      if (heroSection) {
        const heroHeight = heroSection.offsetHeight;
        setIsScrolled(window.scrollY > heroHeight - 80);
        const scrollRatio = window.scrollY / heroHeight;
        const zoomLevel = 100 + (scrollRatio * 10);
        setBackgroundZoom(Math.min(zoomLevel, 110));
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        isMobileMenuOpen
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  // 🛠️ Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Simple email regex for validation
  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handlesubmit = (e) => {
    e.preventDefault();

    // Check internet connection
    if (!navigator.onLine) {
      setError("❌ You are offline. Please connect to the internet before submitting.");
      return;
    }

    // Field validations
    if (!name.trim() || !email.trim() || !product.trim() || !message.trim()) {
      setError("⚠️ Please fill in all fields before submitting.");
      return;
    }

    if (!validateEmail(email)) {
      setError("⚠️ Please enter a valid email address.");
      return;
    }

    // Clear error before sending
    setError('');

    const serviceId = 'service_hadwq5e';
    const templateId = 'template_44dxugw';
    const publicKey = 'q0qwPDhKZy0AQt-Wn';

    const templateParams = { name, email, product, message };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        alert("✅ Email sent successfully!");
        setName('');
        setEmail('');
        setProduct('');
        setMessage('');
      })
      .catch(() => {
        setError("❌ Error sending email. check your internet connection  try again later.");
      });
  };





  return (
    <div className="min-h-screen bg-white smooth-scroll">
      {/* Sticky Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'header-solid' : 'header-transparent'}`}>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className={`text-2xl font-bold ${isScrolled ? 'header-text-dark' : 'header-text-white'}`}>
            ALSA RESOURCES
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection("home")}
              className={`font-bold nav-link ${isScrolled ? 'header-text-dark' : 'header-text-white'}`}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className={`font-bold nav-link ${isScrolled ? 'header-text-dark' : 'header-text-white'}`}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("categories")}
              className={`font-bold nav-link ${isScrolled ? 'header-text-dark' : 'header-text-white'}`}
            >
              Categories
            </button>
            <button 
              onClick={() => scrollToSection("portfolio")}
              className={`font-bold nav-link ${isScrolled ? 'header-text-dark' : 'header-text-white'}`}
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection("testimonials")}
              className={`font-bold nav-link ${isScrolled ? 'header-text-dark' : 'header-text-white'}`}
            >
              Testimonials
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className={`font-bold nav-link ${isScrolled ? 'header-text-dark' : 'header-text-white'}`}
            >
              Contact
            </button>
          </nav>

          {/* Mobile Hamburger Menu Button */}
          <button 
            className={`md:hidden ${isScrolled ? 'header-text-dark' : 'header-text-white'} transition-transform active:scale-80 focus:outline-none`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          
          <div ref={mobileMenuRef}  className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-sm px-4 pt-1 pb-3 shadow-md rounded-b-lg">

            <div className="flex justify-end">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-800 hover:text-gray-900 text-2xl font-bold transition-transform active:scale-95 focus:outline-none"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            
            <nav className="mt-0 space-y-4">
              <button 
                onClick={() => scrollToSection("home")}
                className={`block w-full font-bold nav-link `}
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className={`block w-full font-bold nav-link `}
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("categories")}
                className={`block w-full font-bold nav-link`}
              >
                Categories
              </button>
              <button 
                onClick={() => scrollToSection("portfolio")}
                className={`block w-full font-bold nav-link `}
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection("testimonials")}
                className={`block w-full font-bold nav-link `}
              >
                Testimonials
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className={`block w-full font-bold nav-link `}
              >
                Contact
              </button>
            </nav>
            

          </div>
        )}
      </header>

      {/* Hero Section */}
      <section 
        id="home"
        className="hero-section h-screen flex items-center justify-center relative overflow-hidden"
        style={{ 
          backgroundImage: `url(${heroImages[currentHeroImage]})`,
          backgroundSize: `${backgroundZoom}%`,
          transition: `background-size 0.1s linear`
        }}
      >

        <div className="relative z-10 text-left text-white px-4 max-w-4xl mx-auto fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-wrap" style={{ fontSize: '2.1rem' }}>
            ALSA RESOURCES
          </h1>
          <p className="text-xl md:text-2xl mb-8 silver-accent text-wrap">
            World-Class Doors, Delivered to Your Space
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-start">
            <Button 
              size="lg" 
              className="silver-bg text-white hover:bg-gray-600 transition-colors px-8 py-3 rounded-full button-animate"
              onClick={() => scrollToSection("categories")}
            >
              Explore Doors
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About ALSA RESOURCES
            </h2>
            <div className="section-divider w-24 mx-auto mb-8"></div>

            
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              At ALSA RESOURCES, we specialize in sourcing and delivering the finest doors from around the world. 
              With our expertise in global sourcing, commitment to premium quality, and dedication to customer satisfaction, 
              we bring you an unparalleled selection of doors that combine traditional craftsmanship with modern innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Door Categories Section */}
      <section id="categories" className="py-20 px-4 bg-gray-50 ">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Explore Our World of Doors
            </h2>
            <div className="section-divider w-24 mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover our curated collection of doors from renowned manufacturers across the globe.
            </p>
          </div>





          <div className="sm:hidden overflow-x-auto">
            <div className="flex gap-4 px-2 w-max">
              {[
                { name: 'Italian Doors', image: italianDoor, description: 'Elegant craftsmanship from Italy' },
                { name: 'American Doors', image: heroImage3, description: 'Modern designs from America' },
                { name: 'Turkish Doors', image: turkishDoor, description: 'Traditional artistry from Turkey' },
                { name: 'German Doors', image: heroImage1, description: 'Precision engineering from Germany' }
              ].map((category, index) => (
                <Card
                  key={index}
                  className="w-[220px] sm:w-[260px] flex-shrink-0 card-hover cursor-pointer bg-white border-0 shadow-lg rounded-xl p-0 mb-5"
                >
                  <img 
                    src={category.image} 
                    alt={category.name}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-300 hover:scale-105 rounded-t-xl aspect-[4/3]"
                  />
                  
                  <CardContent className="p-4">
                    <h3 className="text-base font-semibold text-gray-900 mb-1">{category.name}</h3>
                    <p className="text-sm text-gray-600">{category.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Desktop Grid - Visible only on sm and above */}
          <div className="hidden sm:grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-5">
            {[
              { name: 'Italian Doors', image: italianDoor, description: 'Elegant craftsmanship from Italy' },
              { name: 'American Doors', image: heroImage3, description: 'Modern designs from America' },
              { name: 'Turkish Doors', image: turkishDoor, description: 'Traditional artistry from Turkey' },
              { name: 'German Doors', image: heroImage1, description: 'Precision engineering from Germany' }
            ].map((category, index) => (
              <Card key={index} className="card-hover cursor-pointer bg-white border-0 shadow-lg rounded-xl p-0 ">
                <img 
                  src={category.image} 
                  alt={category.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105 block aspect-[4/3] rounded-t-xl"
                />
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-gray-600">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>


        </div>
      </section>

      {/* Why Choose ALSA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose ALSA RESOURCES?
            </h2>
            <div className="section-divider w-24 mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Globe,
                title: 'Global Variety',
                description: 'Access to a diverse range of doors from around the world.'
              },
              {
                icon: Award,
                title: 'Premium Quality',
                description: 'Uncompromising quality standards for every door.'
              },
              {
                icon: Users,
                title: 'Expert Support',
                description: 'Dedicated team to guide you through selection and purchase.'
              },
              {
                icon: Settings,
                title: 'Custom Orders',
                description: 'Tailored solutions to meet unique design and size requirements.'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center fade-in p-4 sm:p-0">
                <div className="silver-bg w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">{feature.title}</h3>
                <p className="text-sm sm:text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 parallax-section" style={{ backgroundImage: `url(${parallaxBg1})` }}>
        <div className="portfolio-overlay py-20 px-5 rounded-xl ">
          <div className="container mx-auto max-w-6xl text-center text-white fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Recent Works
            </h2>
            <div className="section-divider w-24 mx-auto mb-8 silver-bg"></div>
            <p className="text-lg mb-12 max-w-3xl mx-auto">
              Explore some of our recently completed projects, showcasing the beauty and quality of our imported doors.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
              {[
                { image: portfolioImage1, title: 'Modern Villa Entry', description: 'Sleek design for a contemporary home.' },
                { image: portfolioImage2, title: 'Classic French Doors', description: 'Timeless elegance for a traditional residence.' },
                { image: portfolioImage3, title: 'Industrial Loft Door', description: 'Robust and stylish solution for urban living.' }
              ].map((project, index) => (
                <Card 
                  key={index} 
                  className="card-hover bg-white border-0 shadow-lg text-gray-900 rounded-xl overflow-hidden w-full sm:w-auto p-0"
                >
                  {/* Image flush to top */}
                  <img 
                    src={project.image} 
                    alt={project.title}
                    loading="lazy"
                    className="w-full object-cover aspect-[4/3] block"
                  />
                  
                  <CardContent className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-600">{project.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
          </div>
        </div>
      </section>

      {/* Customer Count Section */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="container mx-auto max-w-6xl text-center fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Achievements
          </h2>
          <div className="section-divider w-24 mx-auto mb-8 silver-bg "></div>
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-4 sm:gap-8 mt-12">
            <div className="p-3 sm:p-6 bg-white/10 rounded-xl backdrop-blur-sm">
              <p className="text-2xl sm:text-5xl font-bold silver-accent">1500+</p>
              <p className="text-sm sm:text-xl mt-1 sm:mt-2">Happy Customers</p>
            </div>
            <div className="p-3 sm:p-6 bg-white/10 rounded-xl backdrop-blur-sm">
              <p className="text-2xl sm:text-5xl font-bold silver-accent">5000+</p>
              <p className="text-sm sm:text-xl mt-1 sm:mt-2">Doors Delivered</p>
            </div>
            <div className="p-3 sm:p-6 bg-white/10 rounded-xl backdrop-blur-sm ">
              <p className="text-2xl sm:text-5xl font-bold silver-accent">10+</p>
              <p className="text-sm sm:text-xl mt-1 sm:mt-2">Countries Sourced</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Our Clients Say
            </h2>
            <div className="section-divider w-24 mx-auto mb-8"></div>
          </div>

          <div className="grid grid-row-2 sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-8">
            <Card className="bg-white border-0 shadow-lg p-4 sm:p-8 fade-in rounded-xl">
              <div className="flex items-center mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-sm sm:text-lg text-gray-700 mb-3 sm:mb-4 leading-relaxed">
                "ALSA RESOURCES provided us with the most beautiful Italian doors. The quality is exceptional, and the service was seamless from start to finish. Highly recommended!"
              </p>
              <p className="text-sm sm:font-semibold text-gray-900">- Jane Doe, Architect</p>
            </Card>
            <Card className="bg-white border-0 shadow-lg p-4 sm:p-8 fade-in rounded-xl">
              <div className="flex items-center mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-sm sm:text-lg text-gray-700 mb-3 sm:mb-4 leading-relaxed">
                "We needed custom doors for our new office, and ALSA RESOURCES delivered beyond our expectations. Their global variety and expert support made the process incredibly easy."
              </p>
              <p className="text-sm sm:font-semibold text-gray-900">- John Smith, Business Owner</p>
            </Card>
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get a Quote or Send an Enquiry
            </h2>
            <div className="section-divider w-24 mx-auto mb-8"></div>
            <p className="text-lg text-gray-600">
              Ready to find your perfect door? Contact us today for personalized assistance.
            </p>
          </div>

          <Card className="bg-white border-0 shadow-lg rounded-xl">
            <CardContent className="p-8">
              
              <form onSubmit={handlesubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <Input 
                      placeholder="Your full name" 
                      id="name" 
                      className="border-gray-300 rounded-xl" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <Input 
                      type="email" 
                      id="email" 
                      placeholder="youremail@example.com" 
                      className="border-gray-300"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Product Interest</label>
                  <Select value={product} onValueChange={(value) => setProduct(value)}>
                    <SelectTrigger className="border-gray-300">
                      <SelectValue placeholder="Select door category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="italian">Italian Doors</SelectItem>
                      <SelectItem value="american">American Doors</SelectItem>
                      <SelectItem value="turkish">Turkish Doors</SelectItem>
                      <SelectItem value="german">German Doors</SelectItem>
                      <SelectItem value="custom">Custom Order</SelectItem>
                      <SelectItem value="Nothing Specific">Nothing Specific</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <Textarea 
                    placeholder="Tell us about your requirements..." 
                    className="border-gray-300 min-h-[120px]"
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                    {error}
                  </div>
                )}



                <Button 
                  type="submit" 
                  className="w-full silver-bg hover:bg-gray-600 text-white py-3 button-animate"
                >
                  Send Enquiry
                </Button>
              </form>

            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">ALSA RESOURCES</h3>
              <p className="text-gray-400 mb-4">
                Your trusted partner for world-class doors and exceptional service.
              </p>
              <div className="flex space-x-4">
                
                <a href="https://www.instagram.com/alsaresources?igsh=NG9ud2toc2JnNnNo" target="_blank"><Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" /></a>
              
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Details</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>(+234) 909-864-0336</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>info@alsaresources.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>123 Business Ave, City, State 12345</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
              <p className="text-gray-400 mb-4">Stay updated with our latest collections and offers.</p>
              <div className="flex">
                <Input 
                  placeholder="Your email" 
                  className="bg-gray-800 border-gray-700 text-white rounded-r-none"
                />
                <Button className="silver-bg hover:bg-gray-600 rounded-l-none">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ALSA RESOURCES. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

 