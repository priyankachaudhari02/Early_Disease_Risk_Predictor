"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FileText, Eye, Download, Trash2 } from "lucide-react"
import { useState } from "react"

interface HistoryItem {
  id: string
  date: string
  type: string
  riskLevel: "high" | "medium" | "low"
  status: string
}

const riskColors = {
  high: "text-destructive bg-destructive/10",
  medium: "text-accent bg-accent/10",
  low: "text-green-500 bg-green-500/10",
}

const HistoryCard: React.FC<{ item: HistoryItem; index: number }> = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.05 }}
  >
    <Card className="hover:shadow-lg transition-shadow group">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold">{item.type}</h3>
              <p className="text-sm text-muted-foreground">
                {new Date(item.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className={`px-3 py-1 rounded-full text-sm font-medium ${riskColors[item.riskLevel]}`}>
              {item.riskLevel.charAt(0).toUpperCase() + item.riskLevel.slice(1)} Risk
            </div>
          </div>

          <motion.div
            className="flex gap-2"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Button size="sm" variant="outline" className="w-9 h-9 p-0 bg-transparent">
              <Eye className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="outline" className="w-9 h-9 p-0 bg-transparent">
              <Download className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="outline" className="w-9 h-9 p-0 bg-transparent">
              <Trash2 className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  </motion.div>
)

export function History() {
  const [items] = useState<HistoryItem[]>([
    { id: "1", date: "2024-12-06", type: "Diabetes Risk Assessment", riskLevel: "high", status: "Completed" },
    { id: "2", date: "2024-12-01", type: "Heart Disease Risk Assessment", riskLevel: "medium", status: "Completed" },
    { id: "3", date: "2024-11-28", type: "General Health Check", riskLevel: "low", status: "Completed" },
    { id: "4", date: "2024-11-20", type: "Diabetes Risk Assessment", riskLevel: "medium", status: "Completed" },
    { id: "5", date: "2024-11-15", type: "Kidney Disease Assessment", riskLevel: "low", status: "Completed" },
  ])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div className="mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold mb-2">Assessment History</h1>
            <p className="text-muted-foreground">View and manage all your past health assessments</p>
          </motion.div>

          {/* History List */}
          {items.length > 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="space-y-3">
              {items.map((item, idx) => (
                <HistoryCard key={item.id} item={item} index={idx} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No assessments yet</h3>
              <p className="text-muted-foreground">Start your first health assessment to see results here</p>
              <Button className="mt-6">Start New Assessment</Button>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
