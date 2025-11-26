"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Building2, Receipt, TrendingUp, Globe, Home, Monitor } from "lucide-react"
import { services } from "@/data/siteData"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Receipt,
  TrendingUp,
  Globe,
  Home,
  Monitor,
}

export default function ServicesPreview() {
  return (
    <section className="py-12 lg:py-16 bg-[#f8fafc]">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-4"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a365d] mb-6"
          >
            Comprehensive Finance & Advisory Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#64748b] max-w-3xl mx-auto"
          >
            From NMTC applications to international expansion, we provide end-to-end
            support for your business growth and community impact goals.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Building2
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/services/${service.slug}`} className="group block h-full">
                  <div className="bg-white rounded-2xl p-8 h-full border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#d69e2e]/30 transition-all duration-300 hover:-translate-y-1">
                    {/* Icon */}
                    <div className="w-14 h-14 bg-[#1a365d]/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#d69e2e]/10 transition-colors">
                      <Icon className="w-7 h-7 text-[#1a365d] group-hover:text-[#d69e2e] transition-colors" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-[#1a365d] mb-3 group-hover:text-[#d69e2e] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[#64748b] mb-6 line-clamp-3">
                      {service.description}
                    </p>

                    {/* Link */}
                    <div className="flex items-center gap-2 text-[#1a365d] font-medium group-hover:text-[#d69e2e] transition-colors">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-[#1a365d] hover:bg-[#2c5282] text-white font-semibold px-8 py-4 rounded-lg transition-all hover:-translate-y-1"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
