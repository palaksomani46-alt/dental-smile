/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, Calendar, Clock, 
  CheckCircle2, Star, MessageSquare, Shield, Activity, 
  ChevronRight, Facebook, Twitter, Instagram, Linkedin,
  Stethoscope, Sparkles, HeartPulse, UserCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

// --- Data ---
const SERVICES: Service[] = [
  { 
    id: '1', 
    title: 'Teeth Cleaning', 
    description: 'Professional plaque and tartar removal for a healthy, vibrant smile.',
    icon: Sparkles
  },
  { 
    id: '2', 
    title: 'Root Canal Treatment', 
    description: 'Safe and painless procedures to save your natural teeth from infection.',
    icon: Activity
  },
  { 
    id: '3', 
    title: 'Dental Implants', 
    description: 'Permanent, natural-looking solutions for missing teeth.',
    icon: Shield
  },
  { 
    id: '4', 
    title: 'Teeth Whitening', 
    description: 'Advanced whitening technology to brighten your smile up to 8 shades.',
    icon: Sparkles
  },
  { 
    id: '5', 
    title: 'Braces & Aligners', 
    description: 'Customized orthodontic treatments for perfectly aligned teeth.',
    icon: HeartPulse
  },
  { 
    id: '6', 
    title: 'Oral Surgery', 
    description: 'Expert surgical care for complex dental issues and wisdom teeth.',
    icon: Stethoscope
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Patient',
    content: 'The best dental experience I’ve ever had. The staff is professional and the clinic is modern and spotlessly clean.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Patient',
    content: 'Dr. Smith explained everything clearly and made me feel at ease during my wisdom tooth extraction.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop'
  },
  {
    id: '3',
    name: 'Emma Williams',
    role: 'Patient',
    content: 'I love my new smile! The teeth whitening treatment was quick and the results are amazing.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Booking', href: '#booking' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all h-16 flex items-center ${scrolled ? 'bg-white border-b border-slate-100 shadow-sm' : 'bg-white/80 backdrop-blur-md border-b border-slate-100'}`}>
      <div className="max-w-7xl mx-auto px-10 flex justify-between items-center w-full">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white font-bold transform transition-transform group-hover:rotate-6">S</div>
          <span className="text-xl font-bold tracking-tight text-brand-blue-dark">SmileCare<span className="text-brand-blue font-medium italic">Dental</span></span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-500 hover:text-brand-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4 ml-4">
            <div className="text-right mr-4 hidden lg:block">
              <p className="text-[10px] uppercase tracking-widest text-brand-green font-bold leading-none">Emergency Line</p>
              <p className="text-sm font-bold text-slate-800">+1 (555) 764-5327</p>
            </div>
            <a 
              href="#booking" 
              className="px-5 py-2 bg-brand-blue text-white rounded-full text-sm font-bold shadow-lg shadow-brand-blue/20 hover:opacity-90 transition-all"
            >
              Book Now
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-600">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 md:hidden flex flex-col p-6 gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-gray-700 hover:text-brand-blue py-2"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#booking" 
              onClick={() => setIsOpen(false)}
              className="bg-brand-blue text-white py-4 rounded-xl text-center font-bold"
            >
              Book Appointment
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12 text-center relative">
    {subtitle && (
      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider rounded-full mb-4 inline-block">
        {subtitle}
      </span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-5xl font-extrabold text-brand-blue-dark tracking-tight"
    >
      {children}
    </motion.h2>
    <div className="w-12 h-1.5 bg-brand-blue/20 mx-auto mt-6 rounded-full" />
  </div>
);

export default function App() {
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStatus('loading');
    setTimeout(() => setBookingStatus('success'), 1500);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-brand-blue/10 selection:text-brand-blue">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-16 px-10 max-w-7xl mx-auto overflow-hidden">
        <div className="relative bg-brand-blue/5 rounded-3xl p-10 lg:p-20 flex flex-col justify-center overflow-hidden min-h-[500px] border border-brand-blue/10">
          <div 
            className="absolute right-0 top-0 bottom-0 w-1/2 bg-cover bg-center opacity-80 hidden lg:block" 
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800')",
              clipPath: "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)"
            }} 
          />
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 lg:w-3/5"
          >
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider rounded-full">Health & Wellness</span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-brand-blue-dark mt-6 leading-[1.1] tracking-tight">
              Your Smile,<br />
              <span className="text-brand-blue">Our Priority.</span>
            </h1>
            <p className="text-lg text-slate-600 mt-6 leading-relaxed max-w-md">
              Expert dental care with a gentle touch. Transforming lives one smile at a time with modern technology and expert specialists.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a 
                href="#booking" 
                className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-200 text-center transition-all"
              >
                Schedule Checkup
              </a>
              <a 
                href="#services" 
                className="px-8 py-4 border-2 border-brand-blue/20 text-brand-blue rounded-xl font-bold text-center hover:bg-brand-blue/5 transition-all"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights Banner */}
      <section className="bg-white py-12 relative z-20 -mt-10 max-w-7xl mx-auto px-10">
        <div className="grid md:grid-cols-3 gap-6 bg-white p-8 rounded-[40px] shadow-xl shadow-blue-900/5 border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-brand-blue">
              <Shield size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">State-of-the-Art</h3>
              <p className="text-[11px] text-slate-500 mt-1">Advanced dental technology for your comfort.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-500">
              <UserCircle size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Expert Team</h3>
              <p className="text-[11px] text-slate-500 mt-1">Board-certified specialists with decades of experience.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500">
              <Clock size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Flexible Slots</h3>
              <p className="text-[11px] text-slate-500 mt-1">Weekend and evening appointments available.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading subtitle="About Our Clinic">
              Exceptional Care for All Ages
            </SectionHeading>
            <p className="text-slate-600 mb-6 leading-relaxed">
              SmileCare Dental Clinic has been a cornerstone of dental health in our community for over a decade. Founded by Dr. Sarah Miller, our mission is to provide compassionate, personalized dental care in a relaxing environment.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                'Free Consultation',
                'Insurance Friendly',
                'Advanced Sterilization',
                'Pediatric Specialists',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 size={12} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-white rounded-[40px] border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center gap-6">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200" 
                className="w-20 h-20 rounded-full border-4 border-slate-50 object-cover"
                alt="Dr. Sarah Miller"
                referrerPolicy="no-referrer"
              />
              <div className="text-center sm:text-left">
                <h4 className="text-xl font-bold mb-1 text-brand-blue-dark">Dr. Sarah Miller, DDS</h4>
                <p className="text-brand-blue font-medium mb-2 uppercase tracking-widest text-[10px]">Senior Dental Surgeon</p>
                <p className="text-xs text-slate-500">12+ years of expertise in transforming smiles safely.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6 relative"
          >
            <div className="pt-12">
              <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=500&q=80" className="rounded-3xl shadow-lg mb-6 border border-slate-100" alt="Clinic" referrerPolicy="no-referrer" />
              <div className="bg-brand-blue p-8 rounded-3xl text-white shadow-xl shadow-brand-blue/20">
                <p className="text-5xl font-bold mb-1 tracking-tighter">98%</p>
                <p className="text-[10px] opacity-90 uppercase tracking-widest font-bold">Success Rate</p>
              </div>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=500&q=80" className="rounded-3xl shadow-lg mb-6 border border-slate-100" alt="Equipment" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=500&q=80" className="rounded-3xl shadow-lg border border-slate-100" alt="Treatment" referrerPolicy="no-referrer" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 max-w-7xl mx-auto px-10">
        <SectionHeading subtitle="Services Strip">
          Our Specialities
        </SectionHeading>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.slice(0, 4).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                index % 4 === 0 ? 'bg-brand-blue/5 text-brand-blue' :
                index % 4 === 1 ? 'bg-emerald-50 text-emerald-500' :
                index % 4 === 2 ? 'bg-orange-50 text-orange-500' :
                'bg-purple-50 text-purple-500'
              }`}>
                <service.icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{service.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Appointment Section */}
      <section id="booking" className="py-24 max-w-7xl mx-auto px-10">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Booking Form Card */}
          <div className="lg:w-7/12 bg-white rounded-[40px] p-10 lg:p-16 border border-slate-100 shadow-2xl shadow-blue-900/5">
            <h2 className="text-3xl font-extrabold text-brand-blue-dark mb-10 flex items-center gap-4">
              <span className="w-2.5 h-10 bg-brand-blue rounded-full"></span>
              Join our Clinic
            </h2>
            
            {bookingStatus === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-10"
              >
                <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Request Received</h3>
                <p className="text-slate-500 mb-6">We'll call you shortly to confirm your slot.</p>
                <button onClick={() => setBookingStatus('idle')} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold">New Booking</button>
              </motion.div>
            ) : (
              <form onSubmit={handleBooking} className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">Full Name</label>
                  <input required type="text" placeholder="John Doe" className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-brand-blue outline-none text-sm transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">Phone Number</label>
                    <input required type="tel" placeholder="(555) 000-0000" className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-brand-blue outline-none text-sm transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">Preferred Date</label>
                    <input required type="date" className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-brand-blue outline-none text-sm transition-all" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">Service Type</label>
                  <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-brand-blue outline-none text-sm appearance-none transition-all">
                    <option>General Checkup</option>
                    <option>Teeth Whitening</option>
                    <option>Dental Implants</option>
                  </select>
                </div>
                <button 
                  disabled={bookingStatus === 'loading'}
                  type="submit" 
                  className="w-full py-5 bg-brand-blue text-white rounded-[24px] font-bold shadow-xl shadow-brand-blue/20 active:scale-95 transition-all text-sm uppercase tracking-widest disabled:opacity-50 mt-4"
                >
                  {bookingStatus === 'loading' ? 'Processing...' : 'Submit Appointment'}
                </button>
              </form>
            )}
          </div>
          
          {/* Profile Card */}
          <div className="lg:w-5/12 flex flex-col gap-6">
            <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-xl shadow-blue-900/5 flex flex-col gap-8 flex-1">
              <div className="flex items-center gap-6 border-b border-slate-50 pb-8">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200" 
                  className="w-20 h-20 rounded-full object-cover border-4 border-emerald-50" 
                  alt="Dr. Sarah Miller" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Dr. Sarah Miller, DDS</h3>
                  <p className="text-xs text-slate-500 font-medium">Senior Dental Surgeon • 12 Yrs Exp.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 text-[11px]">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-slate-400 font-bold uppercase mb-2 tracking-widest">Location</p>
                  <p className="font-bold text-slate-700 leading-relaxed text-xs">123 Wellness Blvd, <br />Suite 400, Chicago, IL</p>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-slate-400 font-bold uppercase mb-2 tracking-widest">Working Hours</p>
                  <p className="font-bold text-slate-700 leading-relaxed text-xs">M - F: 9AM - 6PM<br />Sat: 10AM - 2PM</p>
                </div>
              </div>
              <div className="w-full h-40 bg-slate-50 rounded-3xl overflow-hidden relative group cursor-pointer border border-slate-100">
                <div className="absolute inset-0 bg-brand-blue/5 group-hover:bg-transparent transition-all z-10" />
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-[10px] uppercase tracking-widest z-20 group-hover:opacity-0 transition-opacity">
                  View Map Position
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400" 
                  className="w-full h-full object-cover opacity-60 grayscale transition-all group-hover:grayscale-0 shadow-inner" 
                  alt="Map"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <div className="bg-brand-blue rounded-3xl p-8 text-white relative overflow-hidden flex items-center justify-between shadow-xl shadow-brand-blue/30 mt-auto">
                <div className="relative z-10 text-center flex-1 border-r border-white/20">
                  <p className="text-5xl font-extrabold mb-1 tracking-tighter">4.9</p>
                  <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest">Patient Rating</p>
                </div>
                <div className="relative z-10 text-center flex-1">
                  <p className="text-5xl font-extrabold mb-1 tracking-tighter">1.2k</p>
                  <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest">Total Reviews</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-brand-soft-blue px-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Patient Stories">
            Geometric Reviews
          </SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative italic text-slate-600 text-sm flex flex-col gap-6"
              >
                <div className="flex text-yellow-400 gap-0.5">
                  <span className="text-[10px] text-slate-400 mr-2 not-italic font-bold uppercase tracking-widest">Excellent Care</span>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <span key={idx}>★</span>
                  ))}
                </div>
                <p>"{t.content}"</p>
                <div className="flex items-center gap-4 mt-auto not-italic border-t border-slate-50 pt-6">
                  <img src={t.image} alt={t.name} className="w-10 h-10 rounded-xl object-cover border border-slate-100 shadow-sm" referrerPolicy="no-referrer" />
                  <span className="font-bold text-slate-900 text-xs"> — {t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <SectionHeading subtitle="Visit Us">
              Contact & Location
            </SectionHeading>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-soft-blue p-3 rounded-xl text-brand-blue">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Our Clinic</h4>
                    <p className="text-gray-500 text-sm">123 Dental Street, Suite 100<br />Healthcare City, HC 90210</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-brand-soft-blue p-3 rounded-xl text-brand-blue">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Opening Hours</h4>
                    <p className="text-gray-500 text-sm">Mon - Fri: 8am - 6pm<br />Sat: 9am - 3pm</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-soft-blue p-3 rounded-xl text-brand-blue">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Contact</h4>
                    <p className="text-gray-500 text-sm">Direct: (555) 000-1234<br />Emergency: (555) 911-DENT</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-brand-soft-blue p-3 rounded-xl text-brand-blue">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Inquiries</h4>
                    <p className="text-gray-500 text-sm">hello@smilecare.com<br />support@smilecare.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-500 hover:bg-brand-blue hover:text-white transition-all transform hover:-translate-y-1">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="h-full min-h-[400px] bg-gray-100 rounded-[40px] overflow-hidden shadow-inner relative border-4 border-white">
            {/* Simulation of a Map */}
            <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1000&q=80)' }} />
            <div className="absolute inset-0 bg-blue-500/10" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center text-white shadow-2xl relative">
                <MapPin size={32} />
                <div className="absolute inset-0 bg-brand-blue rounded-full animate-ping opacity-20" />
              </div>
              <div className="bg-white px-4 py-2 rounded-xl shadow-xl mt-4 font-bold text-sm whitespace-nowrap">
                SmileCare Dental Clinic
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 px-10 py-6 flex flex-col md:row items-center justify-between text-[10px] text-slate-400 font-medium gap-4">
        <div>© 2024 SmileCare Dental Clinic. All Rights Reserved.</div>
        <div className="flex gap-8 uppercase tracking-widest">
          <a href="#" className="hover:text-brand-blue transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Patient Rights</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Accessibility</a>
        </div>
        <div className="flex gap-6">
          <Facebook size={14} className="hover:text-brand-blue cursor-pointer" />
          <Twitter size={14} className="hover:text-brand-blue cursor-pointer" />
          <Instagram size={14} className="hover:text-brand-blue cursor-pointer" />
        </div>
      </footer>

      {/* WhatsApp Chat Bubble */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white px-4 py-2 rounded-full border border-slate-100 shadow-xl text-xs font-bold text-slate-600 mb-1"
        >
          Need help? Chat with us!
        </motion.div>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-2xl shadow-emerald-200 border-4 border-white cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}

