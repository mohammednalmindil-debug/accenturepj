"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, BarChart3, Bot, Brain, ChevronRight, DollarSign, Home, LineChart, Linkedin, LogOut, MessageSquare, PieChart, ShoppingCart, Sparkles, Target, TrendingUp, UserPlus, Wallet, Zap } from 'lucide-react'

export default function CatalystConsulting() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-100">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Image src="/accenture-logo.png" alt="Accenture" width={120} height={32} className="h-8 w-auto" />
            <div className="h-8 w-px bg-gray-300" />
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-purple-600">CATALYST CONSULTING</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="gap-2">
              <Home className="h-4 w-4" />
              Home
            </Button>
            <Button variant="ghost" size="sm" className="gap-2">
              <UserPlus className="h-4 w-4" />
              Registration
            </Button>
            <Button variant="ghost" size="sm" className="gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-32 bg-gradient-to-br from-indigo-950 via-purple-900 to-purple-950">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-purple-500/30 border border-purple-400/50 backdrop-blur-sm">
              <Sparkles className="h-5 w-5 text-purple-200" />
              <span className="text-base font-semibold text-purple-50">CATALYST CONSULTING AI</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight drop-shadow-lg">
              Empowering Financial
              <br />
              <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-purple-400 bg-clip-text text-transparent">
                Literacy with AI
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              FinCoach: Your AI-powered personal finance advisor, aligned with Saudi Vision 2030's goal of increasing
              financial literacy and digital transformation.
            </p>

            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="gap-2 bg-purple-600 hover:bg-purple-700 text-white shadow-xl shadow-purple-500/30 text-lg px-8 py-6"
                onClick={() => window.location.href = '/home'}
              >
                <Bot className="h-6 w-6" />
                Try FinCoach Now
                <ChevronRight className="h-6 w-6" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm text-lg px-8 py-6"
                onClick={() => window.location.href = '/home'}
              >
                <LineChart className="h-6 w-6" />
                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-200 mb-4">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <span className="text-sm font-medium text-red-600">THE CHALLENGE</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Financial Literacy Gap in Saudi Arabia</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Despite Vision 2030's ambitious goals, many Saudis face significant barriers to financial wellness
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="card-hover-effect border-2 border-red-100">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle className="text-xl">Limited Access</CardTitle>
                <CardDescription>
                  Traditional financial advisors are expensive and inaccessible to most citizens
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-red-500 flex-shrink-0" />
                    <span>High consultation fees</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-red-500 flex-shrink-0" />
                    <span>Limited availability in rural areas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-red-500 flex-shrink-0" />
                    <span>Language and cultural barriers</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="card-hover-effect border-2 border-orange-100">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle className="text-xl">Fragmented Tools</CardTitle>
                <CardDescription>
                  Existing financial apps lack personalization and comprehensive guidance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-orange-500 flex-shrink-0" />
                    <span>Generic advice not tailored to Saudi context</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-orange-500 flex-shrink-0" />
                    <span>No integration with local banking systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-orange-500 flex-shrink-0" />
                    <span>Complex interfaces for non-tech users</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="card-hover-effect border-2 border-yellow-100">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center mb-4">
                  <Brain className="h-6 w-6 text-yellow-600" />
                </div>
                <CardTitle className="text-xl">Low Financial Literacy</CardTitle>
                <CardDescription>Many Saudis lack basic financial knowledge and planning skills</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-yellow-500 flex-shrink-0" />
                    <span>Limited understanding of budgeting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-yellow-500 flex-shrink-0" />
                    <span>Poor savings and investment habits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-yellow-500 flex-shrink-0" />
                    <span>Difficulty setting financial goals</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 creative-gradient-purple">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 border border-white/30 backdrop-blur-sm mb-4">
              <Sparkles className="h-4 w-4 text-white" />
              <span className="text-sm font-medium text-white">OUR SOLUTION</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Introducing FinCoach</h2>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              An AI-powered chatbot that provides personalized financial advice, accessible to everyone
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="card-hover-effect bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl">AI Chat Advisor</CardTitle>
                <CardDescription>
                  24/7 conversational AI that understands your financial situation and goals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-purple-500 flex-shrink-0" />
                    <span>Natural language processing in Arabic & English</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-purple-500 flex-shrink-0" />
                    <span>Context-aware responses</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-purple-500 flex-shrink-0" />
                    <span>Learns from your preferences</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="card-hover-effect bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Smart Goal Tracking</CardTitle>
                <CardDescription>
                  Set and monitor financial goals with AI-powered insights and recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-blue-500 flex-shrink-0" />
                    <span>Personalized savings plans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-blue-500 flex-shrink-0" />
                    <span>Progress tracking & milestones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-blue-500 flex-shrink-0" />
                    <span>Automated reminders & tips</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="card-hover-effect bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">Financial Analysis</CardTitle>
                <CardDescription>
                  Comprehensive insights into your spending patterns and financial health
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" />
                    <span>Expense categorization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" />
                    <span>Budget optimization suggestions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" />
                    <span>Investment recommendations</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 border border-purple-200 mb-4">
              <Sparkles className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-600">OUR TEAM</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet the Catalyst Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A diverse group of innovators committed to financial empowerment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Mohammed Alammar",
                role: "Team Lead - SWE",
                bio: "Leading the technical vision and software engineering excellence",
                linkedin: "#",
              },
              {
                name: "Hanan Juharji",
                role: "PMO - SWE",
                bio: "Managing project operations and software development coordination",
                linkedin: "#",
              },
              {
                name: "Mohammed Almindil",
                role: "BA - IS",
                bio: "Business analysis and information systems specialist",
                linkedin: "#",
              },
              {
                name: "Deema Alotaibi",
                role: "UX/DATA Lead - IT",
                bio: "Leading user experience design and data analytics",
                linkedin: "#",
              },
              {
                name: "Fay Almutairi",
                role: "SA - IT",
                bio: "Solutions architecture and IT infrastructure",
                linkedin: "#",
              },
            ].map((member, index) => (
              <Card key={index} className="card-hover-effect relative">
                <CardHeader>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <CardTitle className="text-center">{member.name}</CardTitle>
                  <CardDescription className="text-center font-medium text-purple-600">{member.role}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 text-center">{member.bio}</p>
                  <div className="flex justify-center pt-2">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium transition-all hover:scale-105 shadow-md hover:shadow-lg"
                    >
                      <Linkedin className="h-5 w-5" />
                      <span>View LinkedIn Profile</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Financial Guidance</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              FinCoach covers all aspects of personal finance management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { icon: Wallet, title: "Budgeting", color: "purple" },
              { icon: TrendingUp, title: "Investing", color: "blue" },
              { icon: PieChart, title: "Savings", color: "green" },
              { icon: ShoppingCart, title: "Spending", color: "orange" },
              { icon: DollarSign, title: "Debt Management", color: "red" },
              { icon: LineChart, title: "Financial Planning", color: "indigo" },
              { icon: Target, title: "Goal Setting", color: "pink" },
              { icon: BarChart3, title: "Analytics", color: "cyan" },
            ].map((category, index) => (
              <Card key={index} className="card-hover-effect text-center">
                <CardHeader>
                  <div
                    className={`w-16 h-16 rounded-xl bg-${category.color}-100 flex items-center justify-center mx-auto mb-4`}
                  >
                    <category.icon className={`h-8 w-8 text-${category.color}-600`} />
                  </div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Your Financial Future?</h2>
            <p className="text-xl text-purple-100">
              Join thousands of Saudis already using FinCoach to achieve their financial goals
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg" 
                className="gap-2 bg-white text-purple-900 hover:bg-purple-50"
                onClick={() => window.location.href = '/home'}
              >
                <Bot className="h-5 w-5" />
                Launch FinCoach
                <ChevronRight className="h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-white text-white hover:bg-white/10 bg-transparent"
                onClick={() => window.location.href = '/home'}
              >
                <LineChart className="h-5 w-5" />
                Watch Demo Video
              </Button>
            </div>

            <div className="pt-8 grid md:grid-cols-3 gap-8 text-left">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-white">10K+</div>
                <div className="text-purple-200">Active Users</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-white">95%</div>
                <div className="text-purple-200">Satisfaction Rate</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-white">24/7</div>
                <div className="text-purple-200">AI Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-4">Catalyst Consulting</h3>
              <p className="text-sm">Empowering financial literacy through AI innovation</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>Features</li>
                <li>Pricing</li>
                <li>Demo</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>About Us</li>
                <li>Team</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2025 Catalyst Consulting. Powered by Accenture. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}