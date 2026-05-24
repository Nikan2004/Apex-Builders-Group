'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Hammer,
  Home,
  CheckCircle,
  HardHat,
  Ruler,
  Paintbrush,
  Star,
  Quote,
} from 'lucide-react';

export default function Home_Page() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-[#C8A45D] selection:text-white">
      {/* HEADER */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-sm py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#0B1F3A] rounded flex items-center justify-center">
              <Home className="text-white w-5 h-5" />
            </div>
            <span className="font-serif text-2xl font-bold text-[#0B1F3A]">
              Apex Builders Group
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-[#1F2933] hover:text-[#C8A45D] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              className="bg-[#0B1F3A] hover:bg-[#C8A45D] text-white px-6 py-2.5 rounded-md font-medium transition-colors duration-300 shadow-sm"
            >
              Get a Free Estimate
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-[#1F2933]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 flex flex-col px-4 gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-[#1F2933] hover:text-[#C8A45D] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-[#0B1F3A] text-white px-6 py-3 rounded-md font-medium text-center hover:bg-[#C8A45D] transition-colors mt-2"
            >
              Get a Free Estimate
            </a>
          </motion.div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="relative pt-24 lg:pt-0 lg:min-h-screen flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://picsum.photos/seed/apexbuild/1920/1080"
              alt="Luxury modern home in San Diego"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
              priority
            />
            <div className="absolute inset-0 bg-[#0B1F3A]/70 mix-blend-multiply" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
                Building Exceptional Homes in San Diego
              </h1>
              <p className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
                Apex Builder Group delivers high-quality custom homes, remodels, and residential
                construction with precision, transparency, and craftsmanship.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href="#contact"
                  className="bg-[#C8A45D] hover:bg-[#b5924d] text-white px-8 py-4 rounded-md font-medium text-lg text-center transition-all duration-300 shadow-lg transform hover:-translate-y-1"
                >
                  Get a Free Estimate
                </a>
                <a
                  href="#projects"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0B1F3A] px-8 py-4 rounded-md font-medium text-lg text-center transition-all duration-300"
                >
                  View Our Work
                </a>
              </div>

              <div className="flex flex-wrap gap-6 items-center border-t border-white/20 pt-8">
                {[
                  { text: 'Custom Homes', icon: Home },
                  { text: 'Remodeling', icon: Hammer },
                  { text: 'Licensed & Reliable', icon: CheckCircle },
                  { text: 'San Diego Based', icon: MapPin },
                ].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-white/90">
                    <badge.icon className="w-5 h-5 text-[#C8A45D]" />
                    <span className="font-medium text-sm sm:text-base">{badge.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-6">
                Trusted Residential Builders in San Diego
              </h2>
              <p className="text-[#1F2933] text-lg leading-relaxed">
                Apex Builder Group is a San Diego-based construction company focused on custom homes,
                residential remodeling, and high-quality building solutions. We combine skilled
                craftsmanship, clear communication, and reliable project management to bring every
                client’s vision to life.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Quality Craftsmanship',
                  desc: 'We use high-grade materials and expert techniques to ensure lasting durability.',
                  icon: Hammer,
                },
                {
                  title: 'Clear Communication',
                  desc: 'Transparent timelines, budgets, and updates throughout the entire process.',
                  icon: Quote,
                },
                {
                  title: 'Built Around Your Vision',
                  desc: 'We collaborate closely with you to realize the exact style and function you desire.',
                  icon: Ruler,
                },
              ].map((feature, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  className="bg-[#F5F7FA] p-8 rounded-xl text-center hover:shadow-lg transition-shadow duration-300 border border-gray-100"
                >
                  <div className="w-14 h-14 bg-[#0B1F3A] rounded-full flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="w-6 h-6 text-[#C8A45D]" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0B1F3A] mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-20 lg:py-32 bg-[#F5F7FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-[#C8A45D] font-bold tracking-wider uppercase text-sm mb-2 block">
                What We Do
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                Our Construction Services
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Custom Home Building',
                  desc: 'From concept to completion, we build custom homes tailored to your lifestyle, budget, and vision.',
                  icon: Home,
                },
                {
                  title: 'Residential Construction',
                  desc: 'Reliable construction services for new residential projects throughout San Diego and surrounding areas.',
                  icon: HardHat,
                },
                {
                  title: 'Home Remodeling',
                  desc: 'Transform kitchens, bathrooms, living spaces, and entire homes with clean, modern remodeling solutions.',
                  icon: Hammer,
                },
                {
                  title: 'Additions & Expansions',
                  desc: 'Create more space with seamless home additions, room expansions, and second-story builds.',
                  icon: Ruler,
                },
                {
                  title: 'Project Management',
                  desc: 'Organized planning, scheduling, coordination, and communication from start to finish.',
                  icon: CheckCircle,
                },
                {
                  title: 'Finish Carpentry & Details',
                  desc: 'Premium finishing touches that give every project a polished and professional result.',
                  icon: Paintbrush,
                },
              ].map((service, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                >
                  <service.icon className="w-10 h-10 text-[#C8A45D] mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="font-serif text-xl font-bold text-[#0B1F3A] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US SECTION */}
        <section className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
              >
                <Image
                  src="https://picsum.photos/seed/apexteam/800/1000"
                  alt="Construction team at work"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#0B1F3A]/20" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-8">
                  Why Homeowners Choose Apex Builder Group
                </h2>
                <ul className="space-y-4">
                  {[
                    'Local San Diego construction experience',
                    'High-quality materials and workmanship',
                    'Transparent estimates and communication',
                    'Clean, organized job sites',
                    'Detail-focused project execution',
                    'Customer-first approach',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#F5F7FA] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-4 h-4 text-[#C8A45D]" />
                      </div>
                      <span className="text-lg text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-8 py-4 rounded-md font-medium text-lg hover:bg-[#C8A45D] transition-colors"
                  >
                    Discuss Your Project <ChevronRight className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-20 lg:py-32 bg-[#0B1F3A] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-[#C8A45D] font-bold tracking-wider uppercase text-sm mb-2 block">
                Portfolio
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">Our Work</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Modern Coastal Home', desc: 'Custom built contemporary oceanfront property.', id: 101 },
                { title: 'Luxury Kitchen Remodel', desc: 'High-end culinary space with precision finishes.', id: 102 },
                { title: 'Complete Home Renovation', desc: 'Full interior and exterior modern transformation.', id: 103 },
                { title: 'Custom Residential Build', desc: 'Ground-up residential construction project.', id: 104 },
                { title: 'Outdoor Living Upgrade', desc: 'Seamless indoor-outdoor living integration.', id: 105 },
                { title: 'Contemporary Bathroom Remodel', desc: 'Spa-like luxury master suite upgrade.', id: 106 },
              ].map((project, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  className="group relative h-80 rounded-xl overflow-hidden cursor-pointer"
                >
                  <Image
                    src={`https://picsum.photos/seed/apex${project.id}/800/600`}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-serif text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {project.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <a
                href="#contact"
                className="inline-block bg-white text-[#0B1F3A] hover:bg-[#C8A45D] hover:text-white px-8 py-4 rounded-md font-medium text-lg transition-colors border border-transparent"
              >
                Start Your Project With Us
              </a>
            </div>
          </div>
        </section>

        {/* PROCESS SECTION */}
        <section className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-4">
                Our Building Process
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                A streamlined, transparent approach to ensure your project is completed on time and meets the highest standards.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 relative">
              <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-[#F5F7FA] -z-10" />
              {[
                { step: '01', title: 'Consultation', desc: 'Tell us about your vision, goals, timeline, and budget.' },
                { step: '02', title: 'Planning & Estimate', desc: 'We create a clear scope of work and provide a professional estimate.' },
                { step: '03', title: 'Construction', desc: 'Our team manages the build with precision, communication, and care.' },
                { step: '04', title: 'Final Walkthrough', desc: 'We review every detail to make sure the finished result meets expectations.' },
              ].map((process, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  className="relative text-center"
                >
                  <div className="w-24 h-24 mx-auto bg-white rounded-full border-4 border-[#F5F7FA] flex items-center justify-center mb-6 shadow-sm z-10 text-[#C8A45D] font-serif text-2xl font-bold">
                    {process.step}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0B1F3A] mb-3">{process.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{process.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section id="testimonials" className="py-20 lg:py-32 bg-[#F5F7FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-[#C8A45D] font-bold tracking-wider uppercase text-sm mb-2 block">
                Reviews
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                What Clients Say
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  quote: 'Apex Builder Group made the entire remodeling process smooth and organized. The quality of work and communication were excellent.',
                  name: 'Michael R.',
                  loc: 'San Diego, CA'
                },
                {
                  quote: 'They treated our home like it was their own. The final result was clean, modern, and better than we expected.',
                  name: 'Sarah L.',
                  loc: 'La Jolla, CA'
                },
                {
                  quote: 'Professional, reliable, and detail-oriented. We would absolutely work with Apex Builder Group again.',
                  name: 'David M.',
                  loc: 'Chula Vista, CA'
                }
              ].map((testimonial, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#C8A45D] text-[#C8A45D]" />
                      ))}
                    </div>
                    <p className="text-gray-700 italic mb-8 leading-relaxed">"{testimonial.quote}"</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#0B1F3A]">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.loc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 lg:py-32 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0B1F3A] mb-6 leading-tight">
                  Start Building Your Dream Home Today
                </h2>
                <p className="text-gray-600 text-lg mb-10">
                  Ready to discuss your next construction or remodeling project? Contact Apex Builder Group for a professional consultation.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#F5F7FA] rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-[#C8A45D]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Call Us</p>
                      <p className="text-lg font-bold text-[#0B1F3A]">(555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#F5F7FA] rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-[#C8A45D]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Email Us</p>
                      <p className="text-lg font-bold text-[#0B1F3A]">info@apexbuildergroup.com</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#F5F7FA] rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-[#C8A45D]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Location</p>
                      <p className="text-lg font-bold text-[#0B1F3A]">San Diego, California</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-[#F5F7FA] p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100"
              >
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" id="name" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C8A45D] bg-white transition-shadow" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input type="email" id="email" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C8A45D] bg-white transition-shadow" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" id="phone" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C8A45D] bg-white transition-shadow" placeholder="(555) 000-0000" />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                    <select id="service" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C8A45D] bg-white transition-shadow text-gray-700">
                      <option>Custom Home Build</option>
                      <option>Home Remodel</option>
                      <option>Kitchen/Bath Renovation</option>
                      <option>Addition/Expansion</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C8A45D] bg-white transition-shadow resize-none" placeholder="Tell us about your project..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-[#0B1F3A] hover:bg-[#C8A45D] text-white font-medium py-4 rounded-md transition-colors duration-300 text-lg shadow-md">
                    Request a Free Estimate
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1F2933] text-white py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Home className="text-[#C8A45D] w-6 h-6" />
                <span className="font-serif text-xl font-bold">Apex Builders Group</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                San Diego’s trusted partner for modern custom homes, high-end remodeling, and seamless residential construction.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 hover:text-[#C8A45D] transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Services</h4>
              <ul className="space-y-3">
                <li className="text-gray-400 hover:text-[#C8A45D] cursor-pointer transition-colors">Custom Home Building</li>
                <li className="text-gray-400 hover:text-[#C8A45D] cursor-pointer transition-colors">Home Remodeling</li>
                <li className="text-gray-400 hover:text-[#C8A45D] cursor-pointer transition-colors">Kitchen & Bath</li>
                <li className="text-gray-400 hover:text-[#C8A45D] cursor-pointer transition-colors">Additions</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C8A45D] flex-shrink-0 mt-1" />
                  <span className="text-gray-400">San Diego, California</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#C8A45D] flex-shrink-0" />
                  <span className="text-gray-400">(555) 123-4567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#C8A45D] flex-shrink-0" />
                  <span className="text-gray-400">info@apexbuildergroup.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Apex Builder Group. All Rights Reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
