"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Menu, X, Shield, Code, Users, BookOpen, Briefcase, LogIn, LogOut, User } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  const navItems = [
    { id: "home", label: "Home", icon: Shield },
    { id: "about", label: "About", icon: Code },
    { id: "projects", label: "Projects", icon: Briefcase },
  ]

  useEffect(() => {
    // Get initial user
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }
    getUser()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id))
      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  const handleCoursesClick = () => {
    if (user) {
      router.push("/dashboard?tab=courses")
    } else {
      router.push("/auth/login?redirect=courses")
    }
    setIsOpen(false)
  }

  const handleInternshipsClick = () => {
    if (user) {
      router.push("/dashboard?tab=internships")
    } else {
      router.push("/auth/login?redirect=internships")
    }
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <Image src="/images/nxtgensec-logo.png" alt="NxtGenSec Logo" width={40} height={40} className="w-10 h-10" />
            <span className="text-xl font-bold">
              <span className="text-orange-400">Nxt</span>
              <span className="text-green-400">Gen</span>
              <span className="text-blue-400">Sec</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                      activeSection === item.id
                        ? "text-blue-400 bg-blue-400/10"
                        : "text-gray-300 hover:text-white hover:bg-gray-800"
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                )
              })}

              <button
                onClick={handleCoursesClick}
                className="px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 flex items-center space-x-2 text-gray-300 hover:text-white hover:bg-gray-800"
              >
                <BookOpen size={16} />
                <span>Courses</span>
              </button>

              <button
                onClick={handleInternshipsClick}
                className="px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 flex items-center space-x-2 text-gray-300 hover:text-white hover:bg-gray-800"
              >
                <Users size={16} />
                <span>Internships</span>
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {loading ? (
              <div className="w-8 h-8 animate-spin rounded-full border-2 border-blue-400 border-t-transparent"></div>
            ) : user ? (
              <div className="flex items-center space-x-3">
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white">
                    <User size={16} className="mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Button onClick={handleSignOut} variant="ghost" size="sm" className="text-gray-300 hover:text-white">
                  <LogOut size={16} className="mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white">
                    <LogIn size={16} className="mr-2" />
                    Login
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-900/95 backdrop-blur-sm">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3 py-2 rounded-md text-base font-medium transition-all duration-300 flex items-center space-x-3 ${
                    activeSection === item.id
                      ? "text-blue-400 bg-blue-400/10"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              )
            })}

            <button
              onClick={handleCoursesClick}
              className="w-full text-left px-3 py-2 rounded-md text-base font-medium transition-all duration-300 flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-800"
            >
              <BookOpen size={20} />
              <span>Courses</span>
            </button>

            <button
              onClick={handleInternshipsClick}
              className="w-full text-left px-3 py-2 rounded-md text-base font-medium transition-all duration-300 flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-800"
            >
              <Users size={20} />
              <span>Internships</span>
            </button>

            <div className="border-t border-gray-700 pt-2 mt-2">
              {loading ? (
                <div className="flex justify-center py-2">
                  <div className="w-6 h-6 animate-spin rounded-full border-2 border-blue-400 border-t-transparent"></div>
                </div>
              ) : user ? (
                <div className="space-y-1">
                  <Link href="/dashboard">
                    <button className="w-full text-left px-3 py-2 rounded-md text-base font-medium transition-all duration-300 flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-800">
                      <User size={20} />
                      <span>Dashboard</span>
                    </button>
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-3 py-2 rounded-md text-base font-medium transition-all duration-300 flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-800"
                  >
                    <LogOut size={20} />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-1">
                  <Link href="/auth/login">
                    <button className="w-full text-left px-3 py-2 rounded-md text-base font-medium transition-all duration-300 flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-800">
                      <LogIn size={20} />
                      <span>Login</span>
                    </button>
                  </Link>
                  <Link href="/auth/signup">
                    <button className="w-full text-left px-3 py-2 rounded-md text-base font-medium transition-all duration-300 flex items-center space-x-3 bg-blue-600 text-white hover:bg-blue-700">
                      <User size={20} />
                      <span>Sign Up</span>
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navigation
