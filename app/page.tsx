"use client"

import { useState, useEffect } from "react"
import { Menu, X, Instagram, Facebook, Linkedin, Twitter, Youtube, Github, ShoppingCart } from "lucide-react"
import Image from "next/image"

export default function MetalCowRobotics() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.1 },
    )

    const sections = document.querySelectorAll("[data-animate]")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Tracks", href: "#tracks" },
    { name: "Our Robots", href: "#robots" },
    { name: "Spotlights", href: "#spotlights" },
    { name: "Gallery", href: "#gallery" },
    { name: "News", href: "#news" },
    { name: "Sponsors", href: "#sponsors" },
  ]

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/metalcowrobotics/#", label: "Instagram" },
    { icon: Facebook, href: "https://www.facebook.com/MetalCowRobotics", label: "Facebook" },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/company/metalcow-robotics---team-4213---first-robotics/posts/?feedView=all",
      label: "LinkedIn",
    },
    { icon: Twitter, href: "https://x.com/metalcow4213", label: "Twitter" },
    { icon: Youtube, href: "https://www.youtube.com/user/TeamMetalCow", label: "YouTube" },
    { icon: Github, href: "https://github.com/MetalCowRobotics", label: "GitHub" },
    { icon: ShoppingCart, href: "https://metalcowrobotics.myspreadshop.com/", label: "Shop" },
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-[#A4D65E] font-bold text-xl" style={{ fontFamily: "var(--font-poppins)" }}>
              MetalCow
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[#A4D65E] hover:scale-110 hover:brightness-125 transition-all duration-300"
                  style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-[#A4D65E]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-black/95 backdrop-blur-md">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-3 py-2 text-[#A4D65E] hover:scale-105 transition-all duration-300"
                    style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Header Section with Background Image */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-background.png"
            alt="MetalCow Engineering Workshop"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <div className="flex items-center justify-center mb-6 space-x-8">
            <Image
              src="/images/metalcow-logo.png"
              alt="MetalCow Robotics Logo"
              width={100}
              height={100}
              className="rounded-full"
            />
            <h1
              className="text-5xl md:text-7xl font-bold text-[#A4D65E] animate-typewriter-breathe"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              MetalCow Robotics
            </h1>
          </div>
          <p
            className="text-xl md:text-2xl text-white/90 animate-fade-in-up"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Part Sport, Part Technology, 100% Awesome
          </p>
          <a
            href="#join-us"
            className="inline-block bg-[#A4D65E] text-black px-8 py-4 rounded-full font-bold hover:scale-105 hover:shadow-lg hover:shadow-[#A4D65E]/50 transition-all duration-300 text-lg mt-8"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            Join Today
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4" data-animate>
        <div
          className={`max-w-7xl mx-auto transition-all duration-1000 ${isVisible.about ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-[#A4D65E] mb-8 border-b-2 border-[#A4D65E] pb-4"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            About
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-lg text-white/90 mb-8 leading-relaxed" style={{ fontFamily: "Arial, sans-serif" }}>
                MetalCow Robotics is a competitive FIRST Robotics team dedicated to inspiring innovation, fostering
                teamwork, and building the next generation of STEM leaders. Our mission combines cutting-edge technology
                with creative problem-solving to compete at the highest levels while making a positive impact in our
                community.
              </p>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSedCgNjB7VPQRk_oeDW1iqdA8rIv1jUmj9c4O9r0kRORkeq_w/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#A4D65E] text-black px-8 py-3 rounded-full font-bold hover:scale-105 hover:shadow-lg hover:shadow-[#A4D65E]/50 transition-all duration-300 mb-12"
                style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
              >
                Join as Student
              </a>
            </div>
            <div className="relative group">
              <Image
                src="/images/team-photo-large.png"
                alt="MetalCow Robotics Team 2025"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl group-hover:scale-105 transition-transform duration-500 mb-8 w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Statistics Cards - Full Width with Maximum Spacing */}
          <div className="w-full mt-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-16 px-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A4D65E]/20 to-[#A4D65E]/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm p-12 rounded-3xl border border-[#A4D65E]/20 hover:border-[#A4D65E]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#A4D65E]/20 min-h-[280px]">
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-[#A4D65E]/10 rounded-full mb-8 group-hover:bg-[#A4D65E]/20 transition-all duration-300 mx-auto">
                      <svg className="w-10 h-10 text-[#A4D65E]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                    </div>
                    <div className="space-y-3">
                      <div
                        className="text-6xl font-bold bg-gradient-to-r from-[#A4D65E] to-[#8BC34A] bg-clip-text text-transparent"
                        style={{ fontFamily: "var(--font-poppins)", fontWeight: "700" }}
                      >
                        10
                      </div>
                      <div
                        className="text-white/90 text-xl font-semibold"
                        style={{ fontFamily: "var(--font-poppins)" }}
                      >
                        Robots
                      </div>
                      <div className="text-white/60 text-base" style={{ fontFamily: "Arial, sans-serif" }}>
                        Completed
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A4D65E]/20 to-[#A4D65E]/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm p-12 rounded-3xl border border-[#A4D65E]/20 hover:border-[#A4D65E]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#A4D65E]/20 min-h-[280px]">
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-[#A4D65E]/10 rounded-full mb-8 group-hover:bg-[#A4D65E]/20 transition-all duration-300 mx-auto">
                      <svg className="w-10 h-10 text-[#A4D65E]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H16c-.8 0-1.54.37-2.01.99L12 11.9l-1.99-2.91A2.5 2.5 0 0 0 8 8H5.46c-.8 0-1.51.55-1.42 1.37L6.5 16H9v6h2v-6h2v6h2z" />
                      </svg>
                    </div>
                    <div className="space-y-3">
                      <div
                        className="text-6xl font-bold bg-gradient-to-r from-[#A4D65E] to-[#8BC34A] bg-clip-text text-transparent"
                        style={{ fontFamily: "var(--font-poppins)", fontWeight: "700" }}
                      >
                        10K+
                      </div>
                      <div
                        className="text-white/90 text-xl font-semibold"
                        style={{ fontFamily: "var(--font-poppins)" }}
                      >
                        Kids
                      </div>
                      <div className="text-white/60 text-base" style={{ fontFamily: "Arial, sans-serif" }}>
                        Inspired
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A4D65E]/20 to-[#A4D65E]/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm p-12 rounded-3xl border border-[#A4D65E]/20 hover:border-[#A4D65E]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#A4D65E]/20 min-h-[280px]">
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-[#A4D65E]/10 rounded-full mb-8 group-hover:bg-[#A4D65E]/20 transition-all duration-300 mx-auto">
                      <svg className="w-10 h-10 text-[#A4D65E]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 4V2C7 1.45 7.45 1 8 1s1 .45 1 1v2h6V2c0-.55.45-1 1-1s1 .45 1 1v2h1c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2h1zm0 4v2h10V8H7zm0 4v2h10v-2H7z" />
                      </svg>
                    </div>
                    <div className="space-y-3">
                      <div
                        className="text-6xl font-bold bg-gradient-to-r from-[#A4D65E] to-[#8BC34A] bg-clip-text text-transparent"
                        style={{ fontFamily: "var(--font-poppins)", fontWeight: "700" }}
                      >
                        3:1
                      </div>
                      <div
                        className="text-white/90 text-xl font-semibold"
                        style={{ fontFamily: "var(--font-poppins)" }}
                      >
                        Ratio
                      </div>
                      <div className="text-white/60 text-base" style={{ fontFamily: "Arial, sans-serif" }}>
                        Student to Mentor
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A4D65E]/20 to-[#A4D65E]/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm p-12 rounded-3xl border border-[#A4D65E]/20 hover:border-[#A4D65E]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#A4D65E]/20 min-h-[280px]">
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-[#A4D65E]/10 rounded-full mb-8 group-hover:bg-[#A4D65E]/20 transition-all duration-300 mx-auto">
                      <svg className="w-10 h-10 text-[#A4D65E]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.6 6.62c-1.44 0-2.8.56-3.77 1.53L12 10.66 10.48 12h.01L7.8 14.39c-.64.64-1.49.99-2.4.99-1.87 0-3.39-1.51-3.39-3.38S3.53 8.62 5.4 8.62c.91 0 1.76.35 2.44 1.03l1.13 1 1.51-1.34L9.22 8.2A5.37 5.37 0 0 0 5.4 6.62C2.42 6.62 0 9.04 0 12s2.42 5.38 5.4 5.38c1.44 0 2.8-.56 3.77-1.53l2.83-2.5.01-.01L13.52 12h-.01l2.69-2.39c.64-.64 1.49-.99 2.4-.99 1.87 0 3.39 1.51 3.39 3.38s-1.52 3.38-3.39 3.38c-.9 0-1.76-.35-2.44-1.03l-1.14-1.01-1.51 1.34 1.27 1.12a5.386 5.386 0 0 0 3.82 1.58c2.98 0 5.4-2.41 5.4-5.38s-2.42-5.38-5.4-5.38z" />
                      </svg>
                    </div>
                    <div className="space-y-3">
                      <div
                        className="text-6xl font-bold bg-gradient-to-r from-[#A4D65E] to-[#8BC34A] bg-clip-text text-transparent"
                        style={{ fontFamily: "var(--font-poppins)", fontWeight: "700" }}
                      >
                        ∞
                      </div>
                      <div
                        className="text-white/90 text-xl font-semibold"
                        style={{ fontFamily: "var(--font-poppins)" }}
                      >
                        Careers
                      </div>
                      <div className="text-white/60 text-base" style={{ fontFamily: "Arial, sans-serif" }}>
                        Opportunities
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tracks Section */}
      <section id="tracks" className="py-20 px-4 bg-gray-900/30" data-animate>
        <div
          className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible.tracks ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-[#A4D65E] mb-12 text-center border-b-2 border-[#A4D65E] pb-4 inline-block w-full"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            Tracks
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Business & Marketing",
                description: "Strategic planning, sponsor relations, and community outreach to support our mission.",
              },
              {
                title: "Design & Manufacturing",
                description: "CAD design, prototyping, and precision manufacturing of competition-ready robots.",
              },
              {
                title: "Code & Electrical",
                description:
                  "Programming autonomous systems and designing electrical architectures for peak performance.",
              },
            ].map((track, index) => (
              <div
                key={index}
                className="bg-gray-800/50 p-8 rounded-lg border border-gray-700 hover:border-[#A4D65E]/50 hover:shadow-lg hover:shadow-[#A4D65E]/20 hover:-translate-y-2 transition-all duration-500"
              >
                <h3
                  className="text-2xl font-bold text-white mb-4"
                  style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
                >
                  {track.title}
                </h3>
                <p className="text-white/80" style={{ fontFamily: "Arial, sans-serif" }}>
                  {track.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Robots Section */}
      <section id="robots" className="py-20 px-4" data-animate>
        <div
          className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible.robots ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-[#A4D65E] mb-8 border-b-2 border-[#A4D65E] pb-4"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            Our Robots
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3
                className="text-3xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
              >
                Meet "Nikola" - Our 2025 Champion
              </h3>
              <p className="text-lg text-white/90 mb-6 leading-relaxed" style={{ fontFamily: "Arial, sans-serif" }}>
                Each year, our team designs and builds a new robot to compete in the FIRST Robotics Competition. Our
                2025 robot, "Nikola," features advanced autonomous capabilities, precision control systems, and
                innovative mechanical solutions that helped us achieve success at regional competitions. Through the
                robot-building process, students gain hands-on experience with real-world engineering challenges and
                develop technical skills that prepare them for future careers in STEM fields.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/images/robot-nikola.png"
                alt="Nikola - 2025 Robot"
                width={500}
                height={500}
                className="rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500 w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Spotlights Section */}
      <section id="spotlights" className="py-20 px-4 bg-gray-900/30" data-animate>
        <div
          className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible.spotlights ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-[#A4D65E] mb-12 text-center border-b-2 border-[#A4D65E] pb-4 inline-block w-full"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            Spotlights
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-white/90 mb-8 leading-relaxed" style={{ fontFamily: "Arial, sans-serif" }}>
                Our team members and mentors are the heart of MetalCow Robotics. From students discovering their passion
                for STEM to experienced mentors sharing their expertise, every individual contributes to our culture of
                innovation, collaboration, and excellence. Together, we're building more than robots – we're building
                futures.
              </p>
            </div>
            <div className="relative group">
              <Image
                src="/images/team-photo-small.png"
                alt="MetalCow Team Members at Competition"
                width={500}
                height={350}
                className="rounded-lg shadow-2xl group-hover:scale-105 transition-transform duration-500 w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4" data-animate>
        <div
          className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible.gallery ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-[#A4D65E] mb-12 text-center border-b-2 border-[#A4D65E] pb-4 inline-block w-full"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            Gallery
          </h2>
          <div className="relative overflow-hidden rounded-lg">
            <div className="flex animate-scroll space-x-6">
              <div className="flex-shrink-0 w-80 h-60">
                <Image
                  src="/images/gallery-1.jpeg"
                  alt="MetalCow mentors with award at competition"
                  width={320}
                  height={240}
                  className="rounded-lg shadow-2xl w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-shrink-0 w-80 h-60">
                <Image
                  src="/images/gallery-2.png"
                  alt="Students with robot project"
                  width={320}
                  height={240}
                  className="rounded-lg shadow-2xl w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-shrink-0 w-80 h-60">
                <Image
                  src="/images/gallery-3.jpeg"
                  alt="Competition pit setup with team banner"
                  width={320}
                  height={240}
                  className="rounded-lg shadow-2xl w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-shrink-0 w-80 h-60">
                <Image
                  src="/images/gallery-4.jpeg"
                  alt="MetalCow robot in workshop"
                  width={320}
                  height={240}
                  className="rounded-lg shadow-2xl w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-shrink-0 w-80 h-60">
                <Image
                  src="/images/gallery-5.jpeg"
                  alt="Team competing in arena"
                  width={320}
                  height={240}
                  className="rounded-lg shadow-2xl w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-shrink-0 w-80 h-60">
                <Image
                  src="/images/gallery-6.jpeg"
                  alt="Team supporters with 4213 signs"
                  width={320}
                  height={240}
                  className="rounded-lg shadow-2xl w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-shrink-0 w-80 h-60">
                <Image
                  src="/images/gallery-7.png"
                  alt="MetalCow mascot with team"
                  width={320}
                  height={240}
                  className="rounded-lg shadow-2xl w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-20 px-4 bg-gray-900/30" data-animate>
        <div
          className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible.news ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-[#A4D65E] mb-12 text-center border-b-2 border-[#A4D65E] pb-4 inline-block w-full"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            News
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700 hover:-translate-y-2 transition-all duration-500">
              <h3
                className="text-2xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
              >
                2025 Competition Results
              </h3>
              <div className="text-white/80 mb-4 space-y-2" style={{ fontFamily: "Arial, sans-serif" }}>
                <p>
                  <strong>Central Missouri Regional:</strong>
                </p>
                <p>
                  Quarterfinalists, Ranked 13th out of 36 teams. Selected as first pick by captain 1736 Robot Casserole
                  along with 3184 Blaze Robotics.
                </p>
                <p>
                  <strong>Central Illinois Regional:</strong>
                </p>
                <p>
                  Semi Finalists, Ranked 13th out of 35 teams. Selected as first pick by captain 3488 Eagle Army along
                  with 10435 team IRS.
                </p>
                <p>
                  <strong>Awards & Recognition:</strong>
                </p>
                <p>Won the Team Spirit Award</p>
                <p>Our mentor Chris Tabor won the Woodie Flowers Award</p>
                <p>Our student Ansh Gupta won the Woodie Flowers Award</p>
              </div>
              <span className="text-[#A4D65E] text-sm font-semibold">April 2025</span>
            </div>
            <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700 hover:-translate-y-2 transition-all duration-500">
              <h3
                className="text-2xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
              >
                MetalCow Advances to World Championship
              </h3>
              <p className="text-white/80 mb-4" style={{ fontFamily: "Arial, sans-serif" }}>
                After an outstanding performance at the Midwest Regional, our team has qualified for the FIRST Robotics
                World Championship in Houston!
              </p>
              <span className="text-[#A4D65E] text-sm font-semibold">April 19, 2023</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section id="sponsors" className="py-20 px-4" data-animate>
        <div
          className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible.sponsors ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-[#A4D65E] mb-8 text-center border-b-2 border-[#A4D65E] pb-4 inline-block w-full"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            Sponsors
          </h2>
          <p
            className="text-lg text-white/90 mb-12 text-center leading-relaxed max-w-4xl mx-auto"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Our sponsors are essential partners in our mission to inspire the next generation of STEM leaders. Their
            support enables us to compete at the highest levels, access cutting-edge technology, and provide
            transformative experiences for our students.
          </p>
          <div className="mb-12 flex justify-center">
            <div className="bg-gray-800/30 p-8 rounded-lg border border-gray-700 hover:border-[#A4D65E]/50 transition-all duration-300">
              <Image
                src="/images/sponsors-logos.png"
                alt="MetalCow Robotics Sponsors"
                width={800}
                height={400}
                className="opacity-90 hover:opacity-100 transition-opacity duration-300 w-full h-auto object-contain"
              />
            </div>
          </div>
          <div className="text-center">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdxtexlcfXeOxVwMQ53jR3pln3fadYKM54ARbawsLN8B0K2UA/viewform?usp=dialog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#A4D65E] text-black px-8 py-3 rounded-full font-bold hover:scale-105 hover:shadow-lg hover:shadow-[#A4D65E]/50 transition-all duration-300"
              style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
            >
              Become a Sponsor
            </a>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section id="join-us" className="py-20 px-4 bg-gray-900/30" data-animate>
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible["join-us"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-[#A4D65E] mb-8 border-b-2 border-[#A4D65E] pb-4 inline-block"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            Join Us
          </h2>
          <p className="text-lg text-white/90 mb-12 leading-relaxed" style={{ fontFamily: "Arial, sans-serif" }}>
            Ready to be part of something extraordinary? Whether you're a student eager to explore STEM or a mentor
            ready to share your expertise, MetalCow Robotics welcomes you to join our innovative community.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSedCgNjB7VPQRk_oeDW1iqdA8rIv1jUmj9c4O9r0kRORkeq_w/viewform?usp=dialog"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#A4D65E] text-black px-8 py-4 rounded-full font-bold hover:scale-105 hover:shadow-lg hover:shadow-[#A4D65E]/50 transition-all duration-300 text-lg"
              style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
            >
              Student Registration
            </a>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdPj_19Nap_OHxrNhTFspKf9nBdlV2DCoY-kFO07bfMHtrfkg/viewform?usp=dialog"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:scale-105 hover:bg-white hover:text-black transition-all duration-300 text-lg"
              style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
            >
              Mentor Registration
            </a>
          </div>
        </div>
      </section>

      {/* Contact & Social Section */}
      <section className="py-20 px-4" data-animate>
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible.contact ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2
            className="text-4xl font-bold text-white mb-12"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            Follow Us
          </h2>
          <div className="flex justify-center space-x-6 flex-wrap gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A4D65E] hover:scale-125 hover:shadow-lg hover:shadow-[#A4D65E]/50 transition-all duration-300 p-3 rounded-full border border-[#A4D65E]/30 hover:border-[#A4D65E]"
                aria-label={social.label}
              >
                <social.icon size={32} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-white/70 mb-2" style={{ fontFamily: "Arial, sans-serif" }}>
            © 2025 MetalCow Robotics. All rights reserved.
          </p>
          <p className="text-white/50 text-sm" style={{ fontFamily: "Arial, sans-serif" }}>
            Part Sport, Part Technology, 100% Awesome
          </p>
        </div>
      </footer>

      {/* Contact Information */}
      <section className="bg-gray-900 py-20 px-4 border-t border-gray-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="text-lg text-white/90 leading-relaxed max-w-3xl mx-auto"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              MetalCow Robotics has been providing McLean County students a hands-on STEM education and career readiness
              experience since 2011. A 4-H SPIN Club which competes in FIRST Robotics Competition, MetalCow Robotics is
              part of a 501(c)(3) non-profit organization.
            </p>
            <div className="w-32 h-1 bg-[#A4D65E] mx-auto mt-8"></div>
          </div>

          <h2
            className="text-5xl font-bold text-[#A4D65E] mb-16 text-center"
            style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
          >
            Contact Us
          </h2>

          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h3
                className="text-3xl font-bold text-white mb-8"
                style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
              >
                Address
              </h3>
              <div className="text-white/80 space-y-3 text-lg" style={{ fontFamily: "Arial, sans-serif" }}>
                <p>University of Illinois Extension</p>
                <p>1615 Commerce Parkway</p>
                <p>Bloomington, Illinois</p>
              </div>
            </div>

            <div className="text-center mb-16">
              <h3
                className="text-3xl font-bold text-white mb-8"
                style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
              >
                Contact Information
              </h3>
              <div className="space-y-4 text-lg" style={{ fontFamily: "Arial, sans-serif" }}>
                <p>
                  <span className="text-[#A4D65E] font-bold">Phone:</span>{" "}
                  <span className="text-white/80">+1 (309) 663-8306</span>
                </p>
                <p>
                  <span className="text-[#A4D65E] font-bold">Email:</span>{" "}
                  <span className="text-white/80">info@metalcowrobotics.com</span>
                </p>
                <p>
                  <span className="text-[#A4D65E] font-bold">Fax:</span>{" "}
                  <span className="text-white/80">+1 (309) 663-8270</span>
                </p>
              </div>
            </div>

            <div className="text-center">
              <h3
                className="text-3xl font-bold text-white mb-10"
                style={{ fontFamily: "var(--font-poppins)", fontWeight: "600" }}
              >
                Follow Us
              </h3>
              <div className="flex justify-center space-x-8">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A4D65E] hover:scale-125 hover:shadow-lg hover:shadow-[#A4D65E]/50 transition-all duration-300 p-4 rounded-full border-2 border-[#A4D65E]/30 hover:border-[#A4D65E]"
                    aria-label={social.label}
                  >
                    <social.icon size={36} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
