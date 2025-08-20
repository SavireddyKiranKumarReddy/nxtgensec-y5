"use client"

import { useState, useEffect, useRef } from "react"
import { Target, Eye, Heart, History, Lightbulb, Shield, Rocket, Globe } from "lucide-react"

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pushing boundaries with cutting-edge technologies and creative solutions",
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      borderColor: "border-blue-400/20",
    },
    {
      icon: Shield,
      title: "Security",
      description: "Ensuring robust protection and privacy in every solution we deliver",
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      borderColor: "border-green-400/20",
    },
    {
      icon: Heart,
      title: "Excellence",
      description: "Committed to delivering the highest quality in everything we do",
      color: "text-orange-400",
      bgColor: "bg-orange-400/10",
      borderColor: "border-orange-400/20",
    },
    {
      icon: Globe,
      title: "Impact",
      description: "Creating meaningful change that transforms businesses and communities",
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      borderColor: "border-purple-400/20",
    },
  ]

  const timeline = [
    {
      year: "2020",
      title: "Foundation",
      description: "Started as a cybersecurity training platform focused on ethical hacking and security fundamentals",
    },
    {
      year: "2022",
      title: "Expansion",
      description: "Launched internship programs and began developing practical cybersecurity tools",
    },
    {
      year: "2023",
      title: "Innovation",
      description: "Expanded into AI, blockchain, and IoT solutions while maintaining our security expertise",
    },
    {
      year: "2024",
      title: "Transformation",
      description: "Evolved into a comprehensive next-generation technology company serving businesses globally",
    },
  ]

  return (
    <section ref={sectionRef} className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-green-500/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="gradient-text">NxtGenSec</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're not just a cybersecurity company. We're pioneers in next-generation technology, transforming
            businesses and developing the talent that will shape tomorrow's digital landscape.
          </p>
        </div>

        {/* Mission, Vision, Values Grid */}
        <div
          className={`grid lg:grid-cols-3 gap-8 mb-20 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Mission */}
          <div className="nxtgen-card p-8 rounded-xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm">
            <div className="flex flex-col items-center text-center h-full">
              <div className="p-4 rounded-full bg-blue-400/10 mb-6 relative">
                <Target className="w-8 h-8 text-blue-400" />
                <div className="absolute inset-0 rounded-full bg-blue-400/10 rotate-slow opacity-20"></div>
              </div>
              <h3 className="text-2xl font-bold text-blue-400 mb-4">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed flex-grow">
                To accelerate the adoption of next-generation technologies while ensuring security, innovation, and
                sustainable growth for businesses and individuals worldwide.
              </p>
              <div className="mt-6">
                <div className="w-8 h-8 rounded-full bg-blue-400/10 border-2 border-blue-400/20 rotate-slow flex items-center justify-center">
                  <Rocket className="w-4 h-4 text-blue-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Vision */}
          <div className="nxtgen-card p-8 rounded-xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm">
            <div className="flex flex-col items-center text-center h-full">
              <div className="p-4 rounded-full bg-green-400/10 mb-6 relative">
                <Eye className="w-8 h-8 text-green-400" />
                <div className="absolute inset-0 rounded-full bg-green-400/10 rotate-slow opacity-20"></div>
              </div>
              <h3 className="text-2xl font-bold text-green-400 mb-4">Our Vision</h3>
              <p className="text-gray-300 leading-relaxed flex-grow">
                A world where cutting-edge technology is accessible, secure, and transformative - empowering every
                organization to thrive in the digital age with confidence and innovation.
              </p>
              <div className="mt-6">
                <div className="w-8 h-8 rounded-full bg-green-400/10 border-2 border-green-400/20 rotate-slow flex items-center justify-center">
                  <Globe className="w-4 h-4 text-green-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Values Preview */}
          <div className="nxtgen-card p-8 rounded-xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm">
            <div className="flex flex-col items-center text-center h-full">
              <div className="p-4 rounded-full bg-orange-400/10 mb-6 relative">
                <Heart className="w-8 h-8 text-orange-400" />
                <div className="absolute inset-0 rounded-full bg-orange-400/10 rotate-slow opacity-20"></div>
              </div>
              <h3 className="text-2xl font-bold text-orange-400 mb-4">Our Values</h3>
              <p className="text-gray-300 leading-relaxed flex-grow">
                Innovation, Security, Excellence, and Impact drive everything we do. These core principles guide our
                approach to technology, business transformation, and talent development.
              </p>
              <div className="mt-6">
                <div className="w-8 h-8 rounded-full bg-orange-400/10 border-2 border-orange-400/20 rotate-slow flex items-center justify-center">
                  <Heart className="w-4 h-4 text-orange-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values Detailed */}
        <div
          className={`mb-20 transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Our <span className="gradient-text-orange">Core Values</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className={`nxtgen-card p-6 rounded-xl ${value.bgColor} ${value.borderColor} border backdrop-blur-sm`}
                >
                  <div className="flex flex-col items-center text-center h-full">
                    <div className={`p-3 rounded-full ${value.bgColor} mb-4 relative`}>
                      <Icon className={`w-6 h-6 ${value.color}`} />
                      <div className={`absolute inset-0 rounded-full ${value.bgColor} rotate-slow opacity-20`}></div>
                    </div>
                    <h4 className={`text-lg font-bold ${value.color} mb-3`}>{value.title}</h4>
                    <p className="text-gray-300 text-sm leading-relaxed flex-grow">{value.description}</p>
                    <div className="mt-4">
                      <div
                        className={`w-6 h-6 rounded-full ${value.bgColor} border-2 ${value.borderColor} rotate-slow flex items-center justify-center`}
                      >
                        <div className={`w-2 h-2 rounded-full ${value.color.replace("text-", "bg-")}`}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Company History Timeline */}
        <div
          className={`transition-all duration-1000 delay-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Our <span className="gradient-text">Journey</span>
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-400 via-green-400 to-orange-400 rounded-full"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <div className="nxtgen-card p-6 rounded-xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm">
                      <div className="flex items-center justify-center mb-4">
                        <History className="w-6 h-6 text-blue-400 mr-2" />
                        <span className="text-2xl font-bold gradient-text">{item.year}</span>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                      <p className="text-gray-300 leading-relaxed">{item.description}</p>
                      <div className="mt-4 flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-blue-400/10 border-2 border-blue-400/20 rotate-slow flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-white rounded-full border-4 border-blue-400"></div>
                  </div>

                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
