"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { TrendingUp, FileDown, Plus, History, Activity, Droplet, AlertTriangle, Scale } from "lucide-react"
import Link from "next/link"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const cardBaseClasses =
  "cursor-pointer hover:shadow-lg transition-all bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30"

const assessments = [
  { icon: Activity, title: "Diabetes Risk", description: "Predict your diabetes risk", href: "/diabetes", color: "from-blue-500 to-blue-600" },
  { icon: AlertTriangle, title: "Cancer Screening", description: "Evaluate cancer risk factors", href: "/cancer", color: "from-red-500 to-red-600" },
  { icon: Droplet, title: "Kidney Health", description: "Assess kidney disease risk", href: "/kidney", color: "from-cyan-500 to-cyan-600" },
  { icon: AlertTriangle, title: "Piles Risk", description: "Check hemorrhoid risk", href: "/piles", color: "from-orange-500 to-orange-600" },
  { icon: Scale, title: "BMI Calculator", description: "Calculate your BMI", href: "/bmi", color: "from-green-500 to-green-600" },
]

const quickActions = [
  { icon: Plus, title: "New Assessment", description: "Start a new health assessment", href: "/diabetes", buttonText: "Begin" },
  { icon: History, title: "View History", description: "Check your previous assessments", href: "/history", buttonText: "View", variant: "outline" },
  { icon: FileDown, title: "Downloads", description: "Download your health reports", href: "#", buttonText: "Access", variant: "outline" },
]

export function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <motion.main className="py-12 px-4" variants={containerVariants} initial="hidden" animate="visible">
        <div className="max-w-6xl mx-auto">
          {/* Welcome */}
          <motion.div variants={itemVariants} className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Access all health assessment tools and manage your health journey</p>
          </motion.div>

          {/* Health Assessments */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Health Assessments</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assessments.map((a, idx) => {
                const Icon = a.icon
                return (
                  <motion.div key={idx} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Link href={a.href} aria-label={`Start ${a.title} assessment`}>
                      <Card className={cardBaseClasses + " h-full"}>
                        <CardHeader>
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${a.color} p-2.5 mb-4`}>
                            <Icon className="w-full h-full text-white" />
                          </div>
                          <CardTitle>{a.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">{a.description}</p>
                          <Button size="sm" className="w-full">
                            Start Assessment
                          </Button>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {quickActions.map((action, idx) => {
              const Icon = action.icon
              return (
                <Card key={idx} className={cardBaseClasses}>
                  <CardHeader>
                    <Icon className="w-5 h-5 text-primary mb-2" />
                    <CardTitle>{action.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{action.description}</p>
                    {action.href.startsWith("#") ? (
                      <Button size="sm" variant={action.variant || "default"}>
                        {action.buttonText}
                      </Button>
                    ) : (
                      <Link href={action.href}>
                        <Button size="sm" variant={action.variant || "default"}>
                          {action.buttonText}
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </motion.div>

          {/* Recent Predictions */}
          <motion.div variants={itemVariants}>
            <Card className={cardBaseClasses}>
              <CardHeader>
                <CardTitle>Recent Predictions</CardTitle>
                <CardDescription>Your latest health assessments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Disease Risk Assessment #{i}</p>
                          <p className="text-sm text-muted-foreground">2 days ago</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}
