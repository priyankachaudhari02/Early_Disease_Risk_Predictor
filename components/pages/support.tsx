"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { MessageCircle, Mail, Phone, AlertCircle } from "lucide-react"

export function Support() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <motion.main className="py-12 px-4" variants={containerVariants} initial="hidden" animate="visible">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={itemVariants} className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Support & Help</h1>
            <p className="text-muted-foreground">Get help with EDRPAC and your health assessments</p>
          </motion.div>

          {/* Contact Methods */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
              <CardHeader>
                <Mail className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Email Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Send us an email anytime</p>
                <p className="font-semibold mb-4">support@edrpac.com</p>
                <Button className="w-full">Send Email</Button>
              </CardContent>
            </Card>

            <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
              <CardHeader>
                <Phone className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Phone Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Call our support team</p>
                <p className="font-semibold mb-4">+1 (888) EDRPAC-1</p>
                <Button className="w-full">Call Now</Button>
              </CardContent>
            </Card>

            <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
              <CardHeader>
                <MessageCircle className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Live Chat</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Chat with our team now</p>
                <p className="font-semibold mb-4">Available 9AM - 9PM</p>
                <Button className="w-full">Start Chat</Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* FAQ Section */}
          <motion.div variants={itemVariants}>
            <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-white/20 dark:border-slate-700/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    q: "How accurate are the disease predictions?",
                    a: "Our predictions are based on machine learning models trained on extensive medical data. However, they should not replace professional medical advice.",
                  },
                  {
                    q: "Is my health data secure?",
                    a: "Yes, all data is encrypted and stored securely. We comply with HIPAA and other health data protection standards.",
                  },
                  {
                    q: "Can I export my health records?",
                    a: "Yes, you can download all your health records in PDF format from your dashboard.",
                  },
                  {
                    q: "How often should I take assessments?",
                    a: "We recommend taking assessments annually or more frequently if recommended by your healthcare provider.",
                  },
                  {
                    q: "Do you offer consultations with doctors?",
                    a: "We provide recommendations based on assessment results. For medical consultations, please contact your healthcare provider.",
                  },
                  {
                    q: "What should I do if I get a high-risk result?",
                    a: "If you receive a high-risk result, we recommend consulting with your healthcare provider for proper diagnosis and treatment.",
                  },
                ].map((faq, i) => (
                  <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}>
                    <h4 className="font-semibold mb-2">{faq.q}</h4>
                    <p className="text-sm text-muted-foreground">{faq.a}</p>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}
