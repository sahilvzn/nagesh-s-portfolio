"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    id: 1,
    question: "What is your typical process for a new project?",
    answer: "Every project begins with a discovery call where we discuss your vision, goals, and timeline. From there, I create a detailed proposal including mood boards and shot lists. Once approved, we move into production, followed by post-production where I handle editing, color grading, and final delivery.",
  },
  {
    id: 2,
    question: "What are your rates and packages?",
    answer: "My rates vary depending on the scope and complexity of the project. I offer both day rates and project-based pricing. For commercial work, I typically start at $2,500 per day, while personal projects and content creation packages begin at $1,500. I'm happy to create a custom quote based on your specific needs.",
  },
  {
    id: 3,
    question: "How far in advance should I book?",
    answer: "I recommend reaching out at least 2-4 weeks in advance for smaller projects and 1-2 months for larger productions. However, I always try to accommodate last-minute requests when possible. The sooner you reach out, the more flexibility we'll have with scheduling.",
  },
  {
    id: 4,
    question: "Do you travel for projects?",
    answer: "Absolutely! While I'm based in Los Angeles, I regularly travel for projects both domestically and internationally. Travel fees and logistics are discussed and agreed upon during the planning phase. Some of my favorite work has come from on-location shoots around the world.",
  },
  {
    id: 5,
    question: "What equipment do you use?",
    answer: "I shoot primarily with Sony and RED cinema cameras, complemented by a range of prime and zoom lenses. For photography, I use the Sony A7 series. My kit also includes professional lighting, audio equipment, and stabilization systems. I'm always upgrading to deliver the highest quality results.",
  },
  {
    id: 6,
    question: "How do you handle revisions?",
    answer: "Each project includes two rounds of revisions in the initial quote. I believe in collaborative refinement, so I work closely with clients during post-production to ensure the final product exceeds expectations. Additional revision rounds can be accommodated at an hourly rate.",
  },
]

function FAQItem({ faq, index, isOpen, onToggle }: { 
  faq: typeof faqs[0]
  index: number
  isOpen: boolean
  onToggle: () => void 
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-border"
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium text-foreground/40 w-8">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-lg font-semibold group-hover:text-foreground/70 transition-colors duration-200">
            {faq.question}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 ml-4"
        >
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pl-14 pr-8 text-foreground/60 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section className="py-24 md:py-32 px-5 md:px-10 lg:px-20 bg-background-cream">
      <div className="max-w-[900px] mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span className="text-sm font-medium text-foreground/50 uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mt-2">
            Common Questions
          </h2>
        </motion.div>

        <div className="divide-y divide-border border-t border-border">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              index={index}
              isOpen={openId === faq.id}
              onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
