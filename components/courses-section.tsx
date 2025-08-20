"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Shield,
  Brain,
  Database,
  Network,
  Code,
  BookOpen,
  Award,
  CheckCircle,
  Zap,
  Cpu,
  Cloud,
  Smartphone,
  Globe,
  ChevronDown,
  ChevronUp,
} from "lucide-react"

const CoursesSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState("")
  const [expandedCourse, setExpandedCourse] = useState<number | null>(null)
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
        "Master the art of ethical hacking with hands-on penetration testing and vulnerability assessment using the latest AI-powered tools and techniques.",
      category: "cybersecurity",
      level: "Beginner to Advanced",
      icon: Shield,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      borderColor: "border-blue-400/20",
      features: [
        "AI-Enhanced Penetration Testing",
        "Advanced Network Security",
        "Web Application Security",
        "Mobile Security Testing",
        "Cloud Security Assessment",
      ],
      content:
        "This comprehensive course covers modern ethical hacking techniques enhanced with AI and machine learning. You'll learn to identify vulnerabilities using automated tools, perform advanced penetration testing, and understand the latest threat vectors. The curriculum includes hands-on labs with real-world scenarios, covering everything from basic reconnaissance to advanced exploitation techniques.",
    },
    {
      id: 2,
      title: "AI & Machine Learning Security",
      description:
        "Learn to secure AI systems and implement ML-powered cybersecurity solutions with cutting-edge technologies and frameworks.",
      category: "ai",
      level: "Intermediate to Advanced",
      icon: Brain,
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      borderColor: "border-green-400/20",
      features: [
        "AI Security Frameworks",
        "ML Threat Detection",
        "Neural Network Security",
        "Adversarial AI Defense",
        "Automated Security Response",
      ],
      content:
        "Dive deep into AI security with this advanced course covering machine learning security, adversarial attacks, and AI-powered defense systems. Learn to build secure AI models, implement ML-based threat detection, and understand the latest developments in AI security research. Includes practical projects with TensorFlow, PyTorch, and specialized security frameworks.",
    },
    {
      id: 3,
      title: "Blockchain Development & Security",
      description:
        "Build secure blockchain applications and understand cryptocurrency security principles with modern Web3 technologies.",
      category: "blockchain",
      level: "Intermediate",
      icon: Database,
      color: "text-orange-400",
      bgColor: "bg-orange-400/10",
      borderColor: "border-orange-400/20",
      features: [
        "Smart Contract Security",
        "DeFi Protocol Development",
        "NFT Security",
        "Cross-chain Security",
        "Blockchain Forensics",
      ],
      content:
        "Master blockchain security and development with this comprehensive course covering smart contract auditing, DeFi security, and Web3 development. Learn Solidity, security best practices, and how to build secure decentralized applications. Includes real-world projects and security auditing techniques used by top blockchain security firms.",
    },
    {
      id: 4,
      title: "Cloud Security Architecture",
      description:
        "Design and implement secure cloud infrastructure for modern enterprises using AI-driven security tools.",
      category: "cloud",
      level: "Intermediate to Advanced",
      icon: Cloud,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      borderColor: "border-purple-400/20",
      features: [
        "Multi-Cloud Security",
        "Container Security",
        "Serverless Security",
        "AI-Powered Monitoring",
        "Zero Trust Architecture",
      ],
      content:
        "Learn to secure cloud environments across AWS, Azure, and GCP with this advanced course. Cover container security, serverless architectures, and implement zero-trust security models. Includes hands-on experience with cloud-native security tools and AI-powered threat detection systems.",
    },
    {
      id: 5,
      title: "IoT & Edge Computing Security",
      description:
        "Secure Internet of Things devices and edge computing networks against emerging cyber threats with AI-enhanced monitoring.",
      category: "iot",
      level: "Advanced",
      icon: Network,
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/10",
      borderColor: "border-cyan-400/20",
      features: ["Device Security", "Edge AI Security", "Industrial IoT Security", "5G Security", "Quantum-Safe IoT"],
      content:
        "Explore IoT security challenges and solutions in this cutting-edge course. Learn to secure connected devices, implement edge computing security, and understand 5G security implications. Includes practical work with IoT platforms, edge AI deployment, and quantum-resistant security protocols.",
    },
    {
      id: 6,
      title: "Quantum Computing & Cryptography",
      description:
        "Understand quantum computing threats and implement quantum-safe cryptographic solutions for future-proof security.",
      category: "quantum",
      level: "Advanced",
      icon: Cpu,
      color: "text-indigo-400",
      bgColor: "bg-indigo-400/10",
      borderColor: "border-indigo-400/20",
      features: [
        "Quantum Algorithms",
        "Post-Quantum Cryptography",
        "Quantum Key Distribution",
        "Quantum-Safe Protocols",
        "Quantum Threat Assessment",
      ],
      content:
        "Prepare for the quantum computing era with this advanced course covering quantum algorithms, post-quantum cryptography, and quantum-safe security implementations. Learn to assess quantum threats and implement quantum-resistant security measures in modern systems.",
    },
    {
      id: 7,
      title: "Mobile Application Security",
      description:
        "Secure mobile applications across iOS and Android platforms using AI-powered security testing and modern frameworks.",
      category: "mobile",
      level: "Intermediate",
      icon: Smartphone,
      color: "text-pink-400",
      bgColor: "bg-pink-400/10",
      borderColor: "border-pink-400/20",
      features: ["iOS Security", "Android Security", "Mobile DevSecOps", "API Security", "Mobile Threat Intelligence"],
      content:
        "Master mobile application security with comprehensive coverage of iOS and Android security. Learn mobile-specific attack vectors, secure coding practices, and implement mobile DevSecOps pipelines. Includes hands-on testing with real mobile applications and security frameworks.",
    },
    {
      id: 8,
      title: "Web3 & DeFi Security",
      description:
        "Specialized course in Web3 security, DeFi protocols, and decentralized application security with AI-enhanced auditing tools.",
      category: "web3",
      level: "Advanced",
      icon: Globe,
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/10",
      borderColor: "border-yellow-400/20",
      features: [
        "DeFi Protocol Security",
        "Smart Contract Auditing",
        "MEV Protection",
        "Cross-chain Security",
        "DAO Security",
      ],
      content:
        "Dive deep into Web3 security with this specialized course covering DeFi protocols, smart contract auditing, and decentralized governance security. Learn advanced auditing techniques, MEV protection strategies, and how to secure complex DeFi ecosystems.",
    },
  ]

  const categories = [
    { id: "cybersecurity", label: "Cybersecurity", icon: Shield },
    { id: "ai", label: "AI & ML Security", icon: Brain },
    { id: "blockchain", label: "Blockchain", icon: Database },
    { id: "cloud", label: "Cloud Security", icon: Cloud },
    { id: "iot", label: "IoT Security", icon: Network },
    { id: "quantum", label: "Quantum Security", icon: Cpu },
    { id: "mobile", label: "Mobile Security", icon: Smartphone },
    { id: "web3", label: "Web3 & DeFi", icon: Globe },
  ]

  const filteredCourses = activeCategory ? courses.filter((c) => c.category === activeCategory) : []

  const toggleCourseExpansion = (courseId: number) => {
    setExpandedCourse(expandedCourse === courseId ? null : courseId)
  }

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
            current trending technologies enhanced with AI. From cybersecurity fundamentals to advanced quantum
            computing and Web3 security.
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(activeCategory === category.id ? "" : category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-green-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <Icon size={16} />
                <span className="text-sm font-medium">{category.label}</span>
              </button>
            )
          })}
        </div>

        {!activeCategory && (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-300 mb-4">Select a Category</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose a technology category above to explore our comprehensive courses designed with cutting-edge AI and
              modern frameworks.
            </p>
          </div>
        )}

        {activeCategory && (
          <div
            className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {filteredCourses.map((course, index) => {
              const Icon = course.icon
              const isExpanded = expandedCourse === course.id
              return (
                <div
                  key={course.id}
                  className={`nxtgen-card rounded-xl ${course.bgColor} ${course.borderColor} border backdrop-blur-sm overflow-hidden group`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Course Header */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg ${course.bgColor}`}>
                        <Icon className={`w-6 h-6 ${course.color}`} />
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-medium border bg-gray-800/50 text-gray-300 border-gray-600`}
                      >
                        {course.level}
                      </div>
                    </div>

                    <h3 className={`text-xl font-bold ${course.color} mb-3`}>{course.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">{course.description}</p>

                    <div className="flex items-center justify-between mb-4">
                      <Button
                        onClick={() => toggleCourseExpansion(course.id)}
                        size="sm"
                        className={`${course.color.replace("text-", "bg-").replace("400", "600")} hover:${course.color.replace("text-", "bg-").replace("400", "700")} text-white`}
                      >
                        Know More
                        {isExpanded ? <ChevronUp className="ml-1 w-4 h-4" /> : <ChevronDown className="ml-1 w-4 h-4" />}
                      </Button>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 space-y-4 border-t border-gray-700 pt-4">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-200 mb-2">Course Content:</h4>
                          <p className="text-gray-300 text-xs leading-relaxed">{course.content}</p>
                        </div>

                        <div>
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
                      </div>
                    )}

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
        )}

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

export default CoursesSection
