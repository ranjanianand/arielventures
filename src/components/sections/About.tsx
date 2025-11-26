"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Target, Briefcase, Shield, Handshake } from "lucide-react"

const highlights = [
  { text: "Renewable energy projects", icon: Target },
  { text: "Real estate development", icon: Briefcase },
  { text: "Small business advisory", icon: Handshake },
  { text: "International business", icon: Shield },
]

export default function AboutPreview() {
  return (
    <section className="py-12 lg:py-16 relative overflow-hidden">
      {/* Background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f8fafc] via-white to-[#f1f5f9]" />

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1a365d]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d69e2e]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-4">
              About Ariel Ventures
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a365d] mb-6">
              Building Stronger Communities
            </h2>
            <p className="text-lg text-[#475569] mb-6 leading-relaxed">
              Founded in Cleveland in 2001, we bring deep expertise in structuring complex deals that
              attract businesses and stimulate growth in Ohio and across the nation.
            </p>
            <p className="text-[#64748b] mb-8 leading-relaxed">
              Our team combines CPA, legal, MBA, and engineering backgrounds to deliver comprehensive
              solutions tailored to each project&apos;s unique requirements and goals.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#1a365d] hover:bg-[#2c5282] text-white font-semibold px-6 py-3 rounded-lg transition-all hover:-translate-y-1"
            >
              Learn More About Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Right Side - Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                >
                  <div className="w-12 h-12 bg-[#1a365d] rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-[#d69e2e]" />
                  </div>
                  <span className="text-sm font-medium text-[#475569] leading-relaxed">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
