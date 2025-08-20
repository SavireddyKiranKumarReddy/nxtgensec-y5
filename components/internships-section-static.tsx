"use client"

import { useState, useEffect, useRef } from "react"
import { CheckCircle, Brain, Shield, Database, Zap, Target, Star } from "lucide-react"

const InternshipsStaticSection = () => {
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

  const fresherPrograms = [
    {
      id: 1,
      title: "Cybersecurity Training Program",
      department: "Security Operations",
      icon: Shield,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      borderColor: "border-blue-400/20",
      requirements: ["Complete our Ethical Hacking course", "Basic programming knowledge"],
      benefits: ["Hands-on training", "Industry certification", "Job placement assistance"],
    },
    {
      id: 2,
      title: "AI/ML Development Program",
      department: "Research & Development",
      icon: Brain,
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      borderColor: "border-green-400/20",
      requirements: ["Complete our AI & ML Security course", "Python programming skills"],
      benefits: ["Real AI project experience", "Research opportunities", "Industry connections"],
    },
    {
      id: 3,
      title: "Blockchain Developer Program",
      department: "Innovation Lab",
      icon: Database,
      color: "text-orange-400",
      bgColor: "bg-orange-400/10",
      borderColor: "border-orange-400/20",
      requirements: ["Complete our Blockchain course", "Web development basics"],
      benefits: ["DeFi project work", "Smart contract development", "Startup opportunities"],
    },
  ]

  const experiencedPrograms = [
    {
      id: 1,
      title: "Senior Security Consultant",
      department: "Consulting Services",
      icon: Target,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      borderColor: "border-purple-400/20",
      requirements: ["5+ years cybersecurity experience", "Industry certifications"],
      benefits: ["High-impact projects", "Competitive compensation", "Equity options"],
    },
    {
      id: 2,
      title: "Lead AI Researcher",
      department: "R&D Division",
      icon: Brain,
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/10",
      borderColor: "border-cyan-400/20",
      requirements: ["PhD or equivalent experience", "Published research"],
      benefits: ["Research leadership", "Conference speaking", "Academic collaboration"],
    },
  ]

  return (
    <section ref={sectionRef} className="py-20 bg-gray-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="gradient-text">Career</span> Programs
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Bridge the gap between learning and professional success. Choose your path based on your experience level
            and career goals.
          </p>
        </div>

        {/* Fresher Programs */}
        <div
          className={`mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-green-400 mb-4">Training-to-Employment Programs</h3>
            <p className="text-gray-300 max-w-xl mx-auto text-sm">
              Complete our courses first, then join our training programs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {fresherPrograms.map((program, index) => {
              const Icon = program.icon
              return (
                <div
                  key={program.id}
                  className={`nxtgen-card rounded-xl ${program.bgColor} ${program.borderColor} border backdrop-blur-sm p-4`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2 rounded-lg ${program.bgColor}`}>
                        <Icon className={`w-5 h-5 ${program.color}`} />
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-400">{program.department}</div>
                      </div>
                    </div>

                    <h3 className={`text-lg font-bold ${program.color} mb-2`}>{program.title}</h3>

                    <div className="mb-3">
                      <h4 className="text-xs font-semibold text-gray-200 mb-1">Prerequisites:</h4>
                      <div className="space-y-1">
                        {program.requirements.map((req) => (
                          <div key={req} className="flex items-center space-x-2 text-xs text-gray-300">
                            <CheckCircle size={10} className="text-green-400" />
                            <span>{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4 flex-grow">
                      <h4 className="text-xs font-semibold text-gray-200 mb-1">Benefits:</h4>
                      <div className="space-y-1">
                        {program.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-center space-x-2 text-xs text-gray-300">
                            <Star size={10} className="text-orange-400" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <div
                        className={`w-6 h-6 rounded-full ${program.bgColor} border-2 ${program.borderColor} rotate-slow flex items-center justify-center`}
                      >
                        <Zap className={`w-3 h-3 ${program.color}`} />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Experienced Programs */}
        <div
          className={`mb-16 transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">Professional Opportunities</h3>
            <p className="text-gray-300 max-w-lg mx-auto text-sm">
              Submit your resume and CV. We'll review and contact you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {experiencedPrograms.map((program, index) => {
              const Icon = program.icon
              return (
                <div
                  key={program.id}
                  className={`nxtgen-card rounded-xl ${program.bgColor} ${program.borderColor} border backdrop-blur-sm p-4`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2 rounded-lg ${program.bgColor}`}>
                        <Icon className={`w-5 h-5 ${program.color}`} />
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-400">{program.department}</div>
                      </div>
                    </div>

                    <h3 className={`text-lg font-bold ${program.color} mb-2`}>{program.title}</h3>

                    <div className="mb-3">
                      <h4 className="text-xs font-semibold text-gray-200 mb-1">Requirements:</h4>
                      <div className="space-y-1">
                        {program.requirements.map((req) => (
                          <div key={req} className="flex items-center space-x-2 text-xs text-gray-300">
                            <CheckCircle size={10} className="text-green-400" />
                            <span>{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4 flex-grow">
                      <h4 className="text-xs font-semibold text-gray-200 mb-1">Benefits:</h4>
                      <div className="space-y-1">
                        {program.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-center space-x-2 text-xs text-gray-300">
                            <Star size={10} className="text-orange-400" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <div
                        className={`w-6 h-6 rounded-full ${program.bgColor} border-2 ${program.borderColor} rotate-slow flex items-center justify-center`}
                      >
                        <Zap className={`w-3 h-3 ${program.color}`} />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default InternshipsStaticSection
