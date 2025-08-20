"use client"

import { useState, useEffect, useRef } from "react"
import { Shield, Brain, Database, Network, Code, BookOpen, Award, CheckCircle, Zap, Cpu, Cloud } from "lucide-react"

const CoursesStaticSection = () => {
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

  const courses = [
    {
      id: 1,
      title: "Ethical Hacking & Penetration Testing",
      description:
        "Master the art of ethical hacking with hands-on penetration testing and vulnerability assessment using the latest AI-powered tools.",
      category: "cybersecurity",
      icon: Shield,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      borderColor: "border-blue-400/20",
      features: ["AI-Enhanced Testing", "Network Security", "Web App Security", "Mobile Security"],
    },
    {
      id: 2,
      title: "AI & Machine Learning Security",
      description:
        "Learn to secure AI systems and implement ML-powered cybersecurity solutions with cutting-edge technologies.",
      category: "ai",
      icon: Brain,
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      borderColor: "border-green-400/20",
      features: ["AI Security Frameworks", "ML Threat Detection", "Neural Network Security", "Automated Response"],
    },
    {
      id: 3,
      title: "Blockchain Development & Security",
      description:
        "Build secure blockchain applications and understand cryptocurrency security principles with modern Web3 technologies.",
      category: "blockchain",
      icon: Database,
      color: "text-orange-400",
      bgColor: "bg-orange-400/10",
      borderColor: "border-orange-400/20",
      features: ["Smart Contract Security", "DeFi Development", "NFT Security", "Cross-chain Security"],
    },
    {
      id: 4,
      title: "Cloud Security Architecture",
      description:
        "Design and implement secure cloud infrastructure for modern enterprises using AI-driven security tools.",
      category: "cloud",
      icon: Cloud,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      borderColor: "border-purple-400/20",
      features: ["Multi-Cloud Security", "Container Security", "Serverless Security", "Zero Trust Architecture"],
    },
    {
      id: 5,
      title: "IoT & Edge Computing Security",
      description: "Secure Internet of Things devices and edge computing networks against emerging cyber threats.",
      category: "iot",
      icon: Network,
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/10",
      borderColor: "border-cyan-400/20",
      features: ["Device Security", "Edge AI Security", "Industrial IoT", "5G Security"],
    },
    {
      id: 6,
      title: "Quantum Computing & Cryptography",
      description: "Understand quantum computing threats and implement quantum-safe cryptographic solutions.",
      category: "quantum",
      icon: Cpu,
      color: "text-indigo-400",
      bgColor: "bg-indigo-400/10",
      borderColor: "border-indigo-400/20",
      features: [
        "Quantum Algorithms",
        "Post-Quantum Cryptography",
        "Quantum Key Distribution",
        "Quantum-Safe Protocols",
      ],
    },
  ]

  return (
    <section ref={sectionRef} className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-green-500/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="gradient-text">Courses</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Master next-generation technologies with our comprehensive training programs designed with the latest
            current trending technologies enhanced with AI.
          </p>
        </div>

        {/* Courses Grid - Static Display */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {courses.map((course, index) => {
            const Icon = course.icon
            return (
              <div
                key={course.id}
                className={`nxtgen-card rounded-xl ${course.bgColor} ${course.borderColor} border backdrop-blur-sm overflow-hidden group`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${course.bgColor}`}>
                      <Icon className={`w-6 h-6 ${course.color}`} />
                    </div>
                  </div>

                  <h3 className={`text-xl font-bold ${course.color} mb-3`}>{course.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">{course.description}</p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-200 mb-2">Key Features:</h4>
                    <div className="space-y-1">
                      {course.features.map((feature) => (
                        <div key={feature} className="flex items-center space-x-2 text-xs text-gray-300">
                          <CheckCircle size={12} className="text-green-400" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Rotating element */}
                  <div className="flex justify-center mt-4">
                    <div
                      className={`w-8 h-8 rounded-full ${course.bgColor} border-2 ${course.borderColor} rotate-slow flex items-center justify-center`}
                    >
                      <Zap className={`w-4 h-4 ${course.color}`} />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Learning Path */}
        <div
          className={`mt-20 transition-all duration-1000 delay-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Your <span className="gradient-text-orange">Learning Journey</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-400/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-blue-400/20">
                <BookOpen className="w-8 h-8 text-blue-400" />
              </div>
              <h4 className="text-xl font-bold text-blue-400 mb-3">1. Learn</h4>
              <p className="text-gray-300">Master cutting-edge technologies through our comprehensive courses</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-400/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-green-400/20">
                <Code className="w-8 h-8 text-green-400" />
              </div>
              <h4 className="text-xl font-bold text-green-400 mb-3">2. Practice</h4>
              <p className="text-gray-300">Apply your skills in real-world projects and hands-on labs</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-400/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-orange-400/20">
                <Award className="w-8 h-8 text-orange-400" />
              </div>
              <h4 className="text-xl font-bold text-orange-400 mb-3">3. Certify</h4>
              <p className="text-gray-300">Earn industry-recognized certifications and advance your career</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CoursesStaticSection
