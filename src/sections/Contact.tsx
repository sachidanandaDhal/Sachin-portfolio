import { motion } from "framer-motion"
import emailjs from "emailjs-com"
import { useState } from "react"

export default function Contact() {
  const [sent, setSent] = useState(false)
  
  const sendEmail = (e: any) => {
    e.preventDefault()

    // These should be set in environment variables
    const SERVICE_ID = "service_id"
    const TEMPLATE_ID = "template_id"
    const PUBLIC_KEY = "public_key"

    emailjs.sendForm(
      SERVICE_ID,
      TEMPLATE_ID,
      e.target,
      PUBLIC_KEY
    ).then(() => setSent(true))
  }

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-h mb-6">Get in Touch</h2>
        <p className="text-xl text-secondary">
          Ready to build something amazing? Send me a message.
        </p>
      </div>

      <div className="max-w-4xl mx-auto bg-social-bg p-8 md:p-16 rounded-3xl border border-border shadow-soft relative overflow-hidden">
        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
             <h3 className="text-3xl font-bold text-accent mb-4">Message Sent! 🎉</h3>
             <p className="text-xl text-secondary">Thank you for reaching out. I'll get back to you soon.</p>
          </motion.div>
        ) : (
          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={sendEmail}>
            <div className="flex flex-col gap-2">
               <label className="font-bold text-h">Name</label>
               <input 
                 name="name"
                 type="text" 
                 placeholder="Your Name" 
                 className="p-4 rounded-xl bg-bg border border-border focus:border-accent outline-none transition-colors"
                 required
               />
            </div>
            <div className="flex flex-col gap-2">
               <label className="font-bold text-h">Email</label>
               <input 
                 name="email"
                 type="email" 
                 placeholder="Your Email" 
                 className="p-4 rounded-xl bg-bg border border-border focus:border-accent outline-none transition-colors"
                 required
               />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
               <label className="font-bold text-h">Message</label>
               <textarea 
                 name="message"
                 rows={5} 
                 placeholder="Your Message" 
                 className="p-4 rounded-xl bg-bg border border-border focus:border-accent outline-none transition-colors resize-none"
                 required
               />
            </div>
            <motion.button
               whileHover={{ scale: 1.02 }}
               whileTap={{ scale: 0.98 }}
               className="md:col-span-2 py-5 bg-accent text-white rounded-xl font-bold text-xl shadow-lg shadow-purple-500/20"
               type="submit"
            >
               Send Message
            </motion.button>
          </form>
        )}
        
        {/* Subtle background blob */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -z-10" />
      </div>
    </section>
  )
}
