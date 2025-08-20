"use client"

import Image from "next/image"
import { Mail, Phone, ArrowUp, Linkedin, Twitter, Github, Globe } from "lucide-react"

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const footerLinks = {
    company: [
      { label: "About Us", action: () => scrollToSection("about") },
      { label: "Our Mission", action: () => scrollToSection("about") },
      { label: "Our Team", href: "#" },
      { label: "Careers", href: "#" },
      { label: "News & Updates", href: "#" },
    ],
    services: [
      { label: "Projects", action: () => scrollToSection("projects") },
      { label: "Courses", action: () => scrollToSection("courses") },
      { label: "Programs", action: () => scrollToSection("internships") },
      { label: "Consulting", href: "#" },
      { label: "Custom Solutions", href: "#" },
    ],
    resources: [
      { label: "Documentation", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Case Studies", href: "#" },
      { label: "Whitepapers", href: "#" },
      { label: "Community Forum", href: "#" },
    ],
    support: [
      { label: "Contact Us", action: () => scrollToSection("contact") },
      { label: "Help Center", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  }

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/nxtgen-sec-7a267b374",
      label: "LinkedIn",
      color: "hover:text-blue-400",
    },
    { icon: Twitter, href: "https://x.com/NxtgenSec", label: "Twitter", color: "hover:text-cyan-400" },
    { icon: Github, href: "https://github.com/nxtgensec", label: "GitHub", color: "hover:text-gray-300" },
    { icon: Globe, href: "https://nxtgensec.org", label: "Website", color: "hover:text-green-400" },
  ]

  return (
    <footer className="bg-gray-950 border-t border-gray-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/2 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-500/2 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <Image
                  src="/images/nxtgensec-logo.png"
                  alt="NxtGenSec Logo"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
                <span className="text-2xl font-bold gradient-text">NxtGenSec</span>
              </div>

              <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
                Leading innovation in next-generation technology and security solutions. We build cutting-edge tools,
                transform businesses, and develop the talent that will shape tomorrow's digital landscape.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3 text-gray-300">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span className="text-sm">demonxtgensec@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Phone className="w-4 h-4 text-green-400" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-400 ${social.color} transition-all duration-300 hover:scale-110`}
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Footer Links */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-4 gap-8">
                {/* Company */}
                <div>
                  <h4 className="text-lg font-bold text-white mb-4">Company</h4>
                  <ul className="space-y-2">
                    {footerLinks.company.map((link) => (
                      <li key={link.label}>
                        {link.action ? (
                          <button
                            onClick={link.action}
                            className="text-gray-400 hover:text-white transition-colors text-sm"
                          >
                            {link.label}
                          </button>
                        ) : (
                          <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Services */}
                <div>
                  <h4 className="text-lg font-bold text-white mb-4">Services</h4>
                  <ul className="space-y-2">
                    {footerLinks.services.map((link) => (
                      <li key={link.label}>
                        {link.action ? (
                          <button
                            onClick={link.action}
                            className="text-gray-400 hover:text-white transition-colors text-sm"
                          >
                            {link.label}
                          </button>
                        ) : (
                          <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Resources */}
                <div>
                  <h4 className="text-lg font-bold text-white mb-4">Resources</h4>
                  <ul className="space-y-2">
                    {footerLinks.resources.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Support */}
                <div>
                  <h4 className="text-lg font-bold text-white mb-4">Support</h4>
                  <ul className="space-y-2">
                    {footerLinks.support.map((link) => (
                      <li key={link.label}>
                        {link.action ? (
                          <button
                            onClick={link.action}
                            className="text-gray-400 hover:text-white transition-colors text-sm"
                          >
                            {link.label}
                          </button>
                        ) : (
                          <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Copyright */}
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 NxtGenSec. All rights reserved. | Pioneering the future of technology and security.
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-all duration-300 hover:scale-105"
            >
              <span className="text-sm">Back to Top</span>
              <div className="p-2 rounded-full bg-gray-800 border border-gray-700 hover:bg-gray-700">
                <ArrowUp className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
