"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Phone, Mail } from "lucide-react"
import { partners } from "@/data/siteData"

export default function CTA() {
  const mainPartner = partners[0]

  return (
    <section className="py-12 lg:py-16 bg-gradient-to-br from-[#1a365d] via-[#2c5282] to-[#1a365d] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d69e2e] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-200 mb-10 leading-relaxed"
          >
            Let our team of experts help you navigate complex financing structures
            and maximize your project&apos;s potential with tax credits and incentives.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-8 py-4 rounded-lg transition-all hover:-translate-y-1 shadow-lg"
            >
              Schedule a Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={`tel:${mainPartner.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg transition-all border border-white/20"
            >
              <Phone className="w-5 h-5" />
              {mainPartner.phone}
            </a>
          </motion.div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-6 text-gray-300 text-sm"
          >
            <a
              href={`mailto:${mainPartner.email}`}
              className="flex items-center gap-2 hover:text-[#d69e2e] transition-colors"
            >
              <Mail className="w-4 h-4" />
              {mainPartner.email}
            </a>
            <span className="hidden sm:inline text-gray-500">|</span>
            <span>Cleveland, Ohio</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
