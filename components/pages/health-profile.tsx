"use client"

import { motion as m, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Edit, Bell, Shield } from "lucide-react"
import { Switch } from "@/components/ui/switch"

const BlurCard: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
    {children}
  </Card>
)

export function HealthProfile() {
  const [editMode, setEditMode] = useState(false)
  const [user, setUser] = useState<any>(null) // Replace `any` with your user type if you have one
  const [notifications, setNotifications] = useState({
    assessmentReminders: true,
    healthTips: true,
    reportUpdates: true,
    medications: true,
  })
  const [settings, setSettings] = useState({
    twoFactor: false,
    dataSharing: false,
    marketingEmails: false,
  })

  useEffect(() => {
    // Fetch user from localStorage
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const handleSaveProfile = () => {
    // Save user changes locally
    if (user) {
      localStorage.setItem("user", JSON.stringify(user))
      setEditMode(false)
      alert("Profile saved successfully!")
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  const profileFields = [
    { label: "Full Name", key: "name", type: "text" },
    { label: "Email", key: "email", type: "text" },
    { label: "Age", key: "age", type: "text" },
    { label: "Gender", key: "gender", type: "select", options: ["Male", "Female", "Other"] },
    { label: "Height", key: "height", type: "text" },
    { label: "Weight", key: "weight", type: "text" },
    { label: "BMI", key: "bmi", type: "static" },
    { label: "Blood Type", key: "bloodType", type: "select", options: ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"] },
  ]

  const notificationSettings = [
    { id: "assessmentReminders", title: "Assessment Reminders", description: "Get reminded to take health assessments" },
    { id: "healthTips", title: "Health Tips", description: "Receive personalized health tips and recommendations" },
    { id: "reportUpdates", title: "Report Updates", description: "Notifications when your reports are ready" },
    { id: "medications", title: "Medication Reminders", description: "Reminders for taking medications and check-ups" },
  ]

  const securitySettings = [
    { id: "twoFactor", title: "Two-Factor Authentication", description: "Add an extra layer of security to your account" },
    { id: "dataSharing", title: "Data Sharing", description: "Allow sharing of anonymized health data for research" },
    { id: "marketingEmails", title: "Marketing Communications", description: "Receive promotional emails and offers" },
  ]

  const healthGoals = [
    { goal: "Lose Weight", target: "Target: 70kg", progress: 65 },
    { goal: "Exercise", target: "3x per week", progress: 75 },
    { goal: "Sleep", target: "8 hours daily", progress: 80 },
    { goal: "Hydration", target: "2L per day", progress: 70 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <motion.main className="py-12 px-4" variants={containerVariants} initial="hidden" animate="visible">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Account & Settings</h1>
            <p className="text-muted-foreground">Manage your profile, preferences, and health information</p>
          </motion.div>

          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="profile" className="flex items-center gap-2">
                <User className="w-4 h-4" /> Profile
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex items-center gap-2">
                <Bell className="w-4 h-4" /> Notifications
              </TabsTrigger>
              <TabsTrigger value="security" className="flex items-center gap-2">
                <Shield className="w-4 h-4" /> Security
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <motion.div variants={itemVariants}>
                <BlurCard>
                  <CardHeader className="pb-6 border-b border-border">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                          <User className="w-10 h-10 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl">{user?.name || "John Doe"}</CardTitle>
                          <CardDescription>{user?.email || "john.doe@example.com"}</CardDescription>
                          <p className="text-xs text-muted-foreground mt-2">Member since {user?.createdAt || "December 2024"}</p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant={editMode ? "destructive" : "outline"}
                        onClick={() => setEditMode(!editMode)}
                        className="bg-transparent"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        {editMode ? "Cancel" : "Edit"}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {profileFields.map((field) => (
                        <div key={field.key}>
                          <p className="text-sm text-muted-foreground mb-2">{field.label}</p>
                          {editMode ? (
                            field.type === "text" ? (
                              <input
                                type="text"
                                value={user?.[field.key] || ""}
                                onChange={(e) => setUser({ ...user, [field.key]: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm"
                              />
                            ) : field.type === "select" ? (
                              <select
                                value={user?.[field.key] || field.options?.[0]}
                                onChange={(e) => setUser({ ...user, [field.key]: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm"
                              >
                                {field.options?.map((opt) => (
                                  <option key={opt}>{opt}</option>
                                ))}
                              </select>
                            ) : (
                              <p className="font-semibold">{user?.[field.key] || field.value}</p>
                            )
                          ) : (
                            <p className="font-semibold">{user?.[field.key] || field.value}</p>
                          )}
                        </div>
                      ))}
                    </div>
                    {editMode && (
                      <div className="mt-6">
                        <Button className="w-full md:w-auto" onClick={handleSaveProfile}>
                          Save Changes
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </BlurCard>
              </motion.div>

              {/* Medical History & Health Goals can remain static for now */}
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <motion.div variants={itemVariants}>
                <BlurCard>
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>Choose what notifications you want to receive</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {notificationSettings.map((notif) => (
                      <motion.div key={notif.id} className="flex items-center justify-between" whileHover={{ x: 5 }}>
                        <div>
                          <p className="font-medium">{notif.title}</p>
                          <p className="text-sm text-muted-foreground">{notif.description}</p>
                        </div>
                        <Switch
                          checked={notifications[notif.id as keyof typeof notifications]}
                          onCheckedChange={(checked) =>
                            setNotifications({ ...notifications, [notif.id]: checked })
                          }
                        />
                      </motion.div>
                    ))}
                  </CardContent>
                </BlurCard>
              </motion.div>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <motion.div variants={itemVariants}>
                <BlurCard>
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>Manage your account security and privacy</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {securitySettings.map((setting) => (
                      <motion.div key={setting.id} className="flex items-center justify-between" whileHover={{ x: 5 }}>
                        <div>
                          <p className="font-medium">{setting.title}</p>
                          <p className="text-sm text-muted-foreground">{setting.description}</p>
                        </div>
                        <Switch
                          checked={settings[setting.id as keyof typeof settings]}
                          onCheckedChange={(checked) =>
                            setSettings({ ...settings, [setting.id]: checked })
                          }
                        />
                      </motion.div>
                    ))}
                  </CardContent>
                </BlurCard>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}
