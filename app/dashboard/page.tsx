"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Users, User, LogOut, Clock } from "lucide-react"

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [courses, setCourses] = useState<any[]>([])
  const [internships, setInternships] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const searchParams = useSearchParams()
  const defaultTab = searchParams.get("tab") || "overview"
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        router.push("/auth/login")
        return
      }
      setUser(user)

      // Fetch courses and internships
      const [coursesRes, internshipsRes] = await Promise.all([
        supabase.from("courses").select("*").order("created_at", { ascending: false }),
        supabase.from("internships").select("*").order("created_at", { ascending: false }),
      ])

      setCourses(coursesRes.data || [])
      setInternships(internshipsRes.data || [])
      setLoading(false)
    }

    getUser()
  }, [router])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 animate-spin rounded-full border-2 border-blue-400 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              Welcome back, <span className="text-blue-400">{user?.user_metadata?.full_name || user?.email}</span>
            </h1>
            <p className="text-gray-400 mt-2">Explore our courses and internship opportunities</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button onClick={() => router.push("/")} variant="outline">
              Back to Home
            </Button>
            <Button onClick={handleSignOut} variant="ghost">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Dashboard Content */}
        <Tabs defaultValue={defaultTab} className="space-y-6">
          <TabsList className="bg-gray-900 border-gray-800">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600">
              <User className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="courses" className="data-[state=active]:bg-green-600">
              <BookOpen className="w-4 h-4 mr-2" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="internships" className="data-[state=active]:bg-orange-600">
              <Users className="w-4 h-4 mr-2" />
              Internships
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-blue-400">Available Courses</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{courses.length}</p>
                  <p className="text-gray-400">Courses ready to explore</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-green-400">Internship Programs</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{internships.length}</p>
                  <p className="text-gray-400">Opportunities available</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-orange-400">Your Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">0%</p>
                  <p className="text-gray-400">Ready to start learning</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <Card key={course.id} className="bg-gray-900 border-gray-800 hover:border-blue-500 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-blue-400">{course.title}</CardTitle>
                    <CardDescription className="text-gray-400">{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          course.difficulty === "Beginner"
                            ? "bg-green-500/20 text-green-400"
                            : course.difficulty === "Intermediate"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {course.difficulty}
                      </span>
                      <div className="flex items-center text-gray-400">
                        <Clock className="w-4 h-4 mr-1" />
                        <span className="text-sm">{course.duration}</span>
                      </div>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Start Course</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="internships" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {internships.map((internship) => (
                <Card
                  key={internship.id}
                  className="bg-gray-900 border-gray-800 hover:border-orange-500 transition-colors"
                >
                  <CardHeader>
                    <CardTitle className="text-orange-400">{internship.title}</CardTitle>
                    <CardDescription className="text-gray-400">{internship.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Type:</span>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            internship.type === "Remote"
                              ? "bg-blue-500/20 text-blue-400"
                              : internship.type === "On-site"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-purple-500/20 text-purple-400"
                          }`}
                        >
                          {internship.type}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Duration:</span>
                        <span className="text-sm text-white">{internship.duration}</span>
                      </div>
                      <Button className="w-full bg-orange-600 hover:bg-orange-700">Apply Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
