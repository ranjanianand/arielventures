"use client"

import { notFound } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, CheckCircle, Building2, Receipt, TrendingUp, Globe, Home, Monitor } from "lucide-react"
import { services } from "@/data/siteData"
import { use } from "react"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Receipt,
  TrendingUp,
  Globe,
  Home,
  Monitor,
}

export default function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const service = services.find((s) => s.slug === slug)

  if (!service) {
    notFound()
  }

  const Icon = iconMap[service.icon] || Building2
  const currentIndex = services.findIndex((s) => s.slug === slug)
  const prevService = currentIndex > 0 ? services[currentIndex - 1] : null
  const nextService = currentIndex < services.length - 1 ? services[currentIndex + 1] : null

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#1a365d] to-[#2c5282]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All Services
            </Link>

            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-10 h-10 text-[#d69e2e]" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                  {service.title}
                </h1>
                <p className="text-xl text-gray-200 leading-relaxed max-w-2xl">
                  {service.description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Main Content */}
            <div>
              <h2 className="text-3xl font-bold text-[#1a365d] mb-8">
                What We Offer
              </h2>
              <div className="space-y-4">
                {service.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-[#f8fafc] rounded-xl"
                  >
                    <CheckCircle className="w-6 h-6 text-[#059669] flex-shrink-0 mt-0.5" />
                    <span className="text-[#475569]">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <div>
              <div className="bg-[#1a365d] rounded-2xl p-8 md:p-10 sticky top-32">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Ready to Get Started?
                </h3>
                <p className="text-gray-300 mb-8">
                  Our expert team is ready to help you navigate {service.title.toLowerCase()}
                  and maximize your project&apos;s potential.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-6 py-3 rounded-lg transition-all w-full justify-center"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <div className="mt-8 pt-8 border-t border-white/20">
                  <p className="text-sm text-gray-400 mb-4">Why Choose Ariel Ventures?</p>
                  <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#d69e2e] rounded-full" />
                      $2B+ in transactions
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#d69e2e] rounded-full" />
                      70+ years combined experience
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#d69e2e] rounded-full" />
                      National NMTC experts
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-[#f8fafc] border-t border-gray-200">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            {prevService ? (
              <Link
                href={`/services/${prevService.slug}`}
                className="flex items-center gap-3 text-[#64748b] hover:text-[#1a365d] transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <div>
                  <p className="text-xs uppercase tracking-wider mb-1">Previous</p>
                  <p className="font-medium">{prevService.shortTitle}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextService ? (
              <Link
                href={`/services/${nextService.slug}`}
                className="flex items-center gap-3 text-[#64748b] hover:text-[#1a365d] transition-colors text-right"
              >
                <div>
                  <p className="text-xs uppercase tracking-wider mb-1">Next</p>
                  <p className="font-medium">{nextService.shortTitle}</p>
                </div>
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>
    </>
  )
}
