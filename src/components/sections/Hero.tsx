"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Building2, Globe, TrendingUp } from "lucide-react"
import { companyInfo } from "@/data/siteData"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-home-v2.jpg"
          alt="City skyline at golden hour"
          fill
          className="object-cover"
          priority
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgIBAwQDAAAAAAAAAAAAAQIDBBEABSEGEhMxQVFh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEQAPQANe1LVKtKMPZmjiU+izAZ/BWp7d1xsVufy1L8Ek/IYrw6/RGdOPLbSqhj3MpI+/o6acHX/2Q=="
          sizes="100vw"
        />
        {/* Dark overlay for text readability - lighter for better image visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d]/80 via-[#1a365d]/50 to-transparent" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 bg-white/15 backdrop-blur-md border border-white/30 text-white px-5 py-2.5 rounded-full text-sm font-medium mb-8"
          >
            <span className="w-2.5 h-2.5 bg-[#d69e2e] rounded-full animate-pulse" />
            {companyInfo.type}
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Empowering Communities Through{" "}
            <span className="text-[#d69e2e]">Strategic Finance</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-3xl"
          >
            Over {companyInfo.stats.transactionValue} in public-private finance transactions.
            Experts in NMTC, tax credits, and economic development since {companyInfo.founded}.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-8 py-4 rounded-lg transition-all hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Explore Our Impact
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1a365d] font-semibold px-8 py-4 rounded-lg transition-all"
            >
              Get in Touch
            </Link>
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-3"
          >
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Building2 className="w-5 h-5 text-[#d69e2e]" />
              <span className="text-white font-medium text-sm">New Markets Tax Credits</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <TrendingUp className="w-5 h-5 text-[#d69e2e]" />
              <span className="text-white font-medium text-sm">Economic Development</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Globe className="w-5 h-5 text-[#d69e2e]" />
              <span className="text-white font-medium text-sm">International Business</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute right-0 top-1/4 w-1/3 h-1/2 bg-[#d69e2e]/10 rounded-l-full blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-1/4 h-1/3 bg-white/5 rounded-r-full blur-3xl" />
    </section>
  )
}
