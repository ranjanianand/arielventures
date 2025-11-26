"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Building,
  Users,
  Globe,
  Award,
  Target,
  Handshake,
  TrendingUp,
  Shield,
  CheckCircle,
  Heart,
  Briefcase,
  MapPin,
  Calendar
} from "lucide-react"
import { companyInfo, propertiesDeveloped, partners } from "@/data/siteData"

export default function AboutPage() {
  // Services focus areas from siteInfo.docx
  const serviceFocus = [
    {
      icon: Building,
      title: "Tax Credits & Incentives",
      description: "NMTC, Historic Tax Credits, Renewable Energy Tax Credits, Conservation Easements, TIF, and HUD financing."
    },
    {
      icon: Globe,
      title: "International Business",
      description: "Entry strategy, transfer pricing, foreign direct investment, exports/imports for US, India, and China markets."
    },
    {
      icon: Briefcase,
      title: "Real Estate Development",
      description: "Multi-layered project financing combining public grants, private equity, and conventional bank loans."
    },
    {
      icon: Shield,
      title: "Compliance & Reporting",
      description: "Proprietary CDe-Solution software approved for CDFI Fund integration, used by CDEs nationally."
    }
  ]

  // Unique differentiators from siteInfo.docx
  const differentiators = [
    "Partners with credentials: Attorney, CPA, MA-Tax, MBA, and Engineer",
    "Pioneered first comprehensive NMTC compliance software in 2003",
    "Secured 4 NMTC allocations totaling $140M since 2003",
    "Assisted CDEs nationwide in obtaining $750M+ in allocations",
    "Founded Ariel Economic Development Fund, a venture capital CDFI (2011)",
    "Organized trade missions, seminars, and training programs nationally"
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hero-about.jpg"
            alt="Professional women business leaders collaborating in meeting"
            fill
            className="object-cover"
            priority
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgIBAwQDAAAAAAAAAAAAAQIDBBEABSEGEhMxQVFh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEQAPQDsNS1aqtdmjikU+i7AZ/BWp7d1xsVqfy1b8Ek/IIrw6/RGdOTFbSqhh3MpI+/o6jcLX/2Q=="
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a365d]/75 via-[#1a365d]/60 to-[#2c5282]/50" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full mb-6">
              <Heart className="w-4 h-4 text-[#d69e2e]" />
              <span className="text-white text-sm font-medium">100% Women-Owned & Minority Firm</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
              Empowering Communities Through Strategic Finance
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed max-w-3xl">
              Since 2001, Ariel Ventures has structured multi-layered project financing in public-private partnerships,
              combining comprehensive economic development incentives to attract businesses and stimulate growth nationwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Stats Bar */}
      <section className="bg-[#1a365d] py-6">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { value: "$2.0B+", label: "Public-Private Transactions" },
              { value: "$140M", label: "NMTC Allocations Secured" },
              { value: "$750M+", label: "Allocations Assisted" },
              { value: "70+", label: "Years Combined Experience" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-12 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-3">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a365d] mb-4">
                Cleveland-Based, Nationally Recognized
              </h2>
              <p className="text-lg text-[#64748b] mb-4 leading-relaxed">
                Ariel Ventures works closely with government agencies, port authorities, US and international
                chambers of commerce, economic and community development corporations, investors and developers.
              </p>
              <p className="text-[#64748b] mb-6 leading-relaxed">
                We help businesses, real estate developers, non-profit and government organizations identify
                and utilize federal, state, and local tax credits and incentives—including New Markets Tax Credits,
                Historic Tax Credits, Renewable Energy Tax Credits, and more.
              </p>

              {/* Partner Preview */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex -space-x-3">
                  {partners.map((partner) => (
                    <div key={partner.id} className="w-12 h-12 rounded-full border-2 border-white overflow-hidden">
                      <Image
                        src={partner.image}
                        alt={partner.name}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1a365d]">3 Expert Partners</p>
                  <p className="text-xs text-[#64748b]">Attorney, CPA, MBA, MA-Tax, BChE</p>
                </div>
              </div>

              <Link
                href="/team"
                className="inline-flex items-center gap-2 text-[#d69e2e] font-semibold hover:gap-3 transition-all"
              >
                Meet Our Leadership Team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Calendar, title: "Founded 2001", desc: "Cleveland, Ohio" },
                { icon: MapPin, title: "4 Properties", desc: "170,000+ sq ft developed" },
                { icon: Globe, title: "Global Presence", desc: "Subsidiaries in India & China" },
                { icon: Award, title: "NMTC Pioneers", desc: "First compliance software" }
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 bg-[#1a365d]/5 rounded-lg flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-[#1a365d]" />
                  </div>
                  <h3 className="font-semibold text-[#1a365d]">{item.title}</h3>
                  <p className="text-sm text-[#64748b]">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-3">
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a365d] mb-4 max-w-3xl mx-auto">
              Finance, Tax, IT & Business Advisory Services
            </h2>
            <p className="text-lg text-[#64748b] max-w-3xl mx-auto">
              Specialized expertise in renewable energy, real estate, small business,
              international business, and economic development projects.
            </p>
          </div>

          {/* Service Focus Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceFocus.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-14 h-14 bg-[#d69e2e]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-7 h-7 text-[#d69e2e]" />
                </div>
                <h3 className="font-bold text-[#1a365d] mb-2">{service.title}</h3>
                <p className="text-sm text-[#64748b]">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#1a365d] hover:bg-[#2c5282] text-white font-semibold px-6 py-3 rounded-lg transition-all"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart Section */}
      <section className="py-12 bg-[#1a365d]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-3">
                What Sets Us Apart
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                A Proactive, Creative Approach
              </h2>
              <p className="text-gray-300 mb-6">
                The partners of Ariel Ventures bring a proactive, creative approach to getting tough deals done.
                Our unique combination of finance, tax, legal, and engineering expertise enables us to structure
                complex multi-layered financing for challenging projects.
              </p>

              <div className="space-y-3">
                {differentiators.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-[#d69e2e] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-200">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Timeline Highlights */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
            >
              <h3 className="text-xl font-bold text-white mb-6">Company Milestones</h3>
              <div className="space-y-5">
                {[
                  { year: "2001", event: "Ariel Ventures founded in Cleveland, Ohio" },
                  { year: "2003", event: "First NMTC allocation secured; CDe-Solution software launched" },
                  { year: "2006", event: "Baker Electric Building co-developed (50,000 sf)" },
                  { year: "2011", event: "Ariel Economic Development Fund CDFI established" },
                  { year: "2012", event: "Ariel International Center opened (68,000 sf)" },
                  { year: "2016", event: "Ariel Pearl Center developed in Old Brooklyn" }
                ].map((milestone, index) => (
                  <div key={index} className="flex items-start gap-4 pb-4 border-b border-white/10 last:border-0 last:pb-0">
                    <div className="text-lg font-bold text-[#d69e2e] min-w-[60px]">{milestone.year}</div>
                    <p className="text-gray-300 text-sm">{milestone.event}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Properties Section - Compact */}
      <section className="py-12 bg-[#f8fafc]">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-2">
                Our Portfolio
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a365d]">
                Properties Developed
              </h2>
            </div>
            <p className="text-[#64748b] mt-2 md:mt-0 md:max-w-md text-right">
              Four catalytic developments totaling 170,000+ square feet in Cleveland
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {propertiesDeveloped.map((property, index) => (
              <motion.div
                key={property.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="bg-[#d69e2e]/10 text-[#d69e2e] px-2.5 py-1 rounded-full text-xs font-semibold">
                    {property.year}
                  </span>
                  <span className="text-sm font-semibold text-[#1a365d]">{property.size}</span>
                </div>
                <h3 className="text-lg font-bold text-[#1a365d] mb-2">{property.name}</h3>
                {property.location && (
                  <p className="text-xs text-[#94a3b8] mb-2">{property.location}</p>
                )}
                <p className="text-sm text-[#64748b] line-clamp-2">{property.description}</p>
                {property.type && (
                  <span className="inline-block mt-3 text-xs bg-[#1a365d]/5 text-[#1a365d] px-2.5 py-1 rounded-full">
                    {property.type}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Charity Section */}
      <section className="py-10 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#f8fafc] to-white rounded-2xl p-8 border border-gray-100 flex flex-col md:flex-row md:items-center gap-6"
          >
            <div className="w-14 h-14 bg-[#d69e2e]/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Heart className="w-7 h-7 text-[#d69e2e]" />
            </div>
            <div className="flex-grow">
              <span className="text-xs text-[#d69e2e] font-semibold uppercase tracking-wider">Our Charitable Mission</span>
              <h3 className="text-xl font-bold text-[#1a365d] mb-2">
                {companyInfo.charity.name}
              </h3>
              <p className="text-[#64748b]">
                Co-founded by the partners of Ariel Ventures in 1997 to {companyInfo.charity.mission.toLowerCase()}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 bg-gradient-to-br from-[#1a365d] to-[#2c5282]">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Discuss Your Project?
          </h2>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">
            Let our expert team help you navigate complex financing structures
            and maximize your project&apos;s potential.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-8 py-3.5 rounded-lg transition-all hover:-translate-y-1"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1a365d] font-semibold px-8 py-3.5 rounded-lg transition-all"
            >
              View Our Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
