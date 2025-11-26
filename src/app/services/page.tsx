"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowRight,
  Building2,
  Receipt,
  TrendingUp,
  Globe,
  Home,
  Monitor,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Briefcase,
  FileCheck,
  Users,
  DollarSign,
  Shield,
  Zap,
  MapPin
} from "lucide-react"
import { companyInfo } from "@/data/siteData"

// Extended services data - VERIFIED against siteData.ts (from siteInfo.docx)
const servicesDetailed = [
  {
    id: "nmtc",
    title: "New Markets Tax Credits",
    shortTitle: "NMTC",
    icon: Building2,
    tagline: "$140 million in allocations secured since 2003",
    description: "Expert NMTC consulting with proprietary compliance software. We have helped CDEs nationwide manage over $750 million in allocations.",
    stats: [
      { value: "$140M", label: "Allocations Secured" },
      { value: "4", label: "CDFI Allocations" },
      { value: "$750M+", label: "CDEs Assisted" },
    ],
    services: [
      {
        title: "Consulting & Compliance",
        items: ["Deal structuring and financial modeling", "QALICB qualification and AUPs", "CDFI/IRS reporting and compliance", "Investor reporting"]
      },
      {
        title: "Software & Tools",
        items: ["CDe-Solution proprietary software", "CDFI Fund integration", "Compliance tracking and alerts"]
      },
      {
        title: "Loan Servicing",
        items: ["Full-service loan administration", "Loan servicing for CDEs nationwide", "Cash flow management", "Document management"]
      }
    ],
    highlight: "Developed the first comprehensive NMTC compliance software, now serving CDEs nationwide.",
    ctaText: "Discuss Your NMTC Project",
    featuredProject: {
      location: "Detroit, MI",
      value: "$185M",
      title: "Major Hotel & Condo Renovation",
      description: "643,000 sf building with 455 hotel rooms and 67 condos",
      financing: ["NMTC", "HTC", "HUD 108", "State Grants"]
    }
  },
  {
    id: "tax-credits",
    title: "Tax Credit Financing",
    shortTitle: "Tax Credits",
    icon: Receipt,
    tagline: "Multi-layered tax credit solutions for complex projects",
    description: "Comprehensive tax credit solutions combining Historic Tax Credits, Renewable Energy Tax Credits, and Conservation Easements with multi-layered financing structures.",
    stats: [
      { value: "HTC", label: "Historic Credits" },
      { value: "RETC", label: "Renewable Energy" },
      { value: "CE", label: "Conservation" },
    ],
    services: [
      {
        title: "Historic Tax Credits (HTC)",
        items: ["Federal Historic Tax Credits", "State Historic Tax Credits", "Combined federal and state credits"]
      },
      {
        title: "Renewable Energy Tax Credits (RETC)",
        items: ["Renewable Energy Tax Credits", "Multi-layered financing structures", "Tax credit investor coordination"]
      },
      {
        title: "Conservation Easements",
        items: ["Conservation Easements structuring", "Tax benefit optimization"]
      }
    ],
    highlight: "Combined NMTC, HTC, and state credits on $185M Detroit hotel project.",
    ctaText: "Explore Tax Credit Options",
    featuredProject: {
      location: "Chicago, IL",
      value: "$45M",
      title: "Film & Television Studio Complex",
      description: "222,190 sf facility on 11 acres with production offices",
      financing: ["HTC", "TIF", "State Grants", "Private Equity"]
    }
  },
  {
    id: "economic-development",
    title: "Economic Development Finance",
    shortTitle: "Economic Dev",
    icon: TrendingUp,
    tagline: "Public-private partnership expertise",
    description: "Navigate complex economic development incentives with TIF, HUD programs, Brownfield financing, and public incentives to achieve project feasibility.",
    stats: [
      { value: "TIF", label: "Tax Increment" },
      { value: "HUD 108", label: "Federal Loans" },
      { value: "Brownfield", label: "Financing" },
    ],
    services: [
      {
        title: "Tax Increment Financing (TIF)",
        items: ["Tax Increment Financing (TIF)", "Port Authority bonds", "State and local incentives"]
      },
      {
        title: "HUD Programs",
        items: ["HUD Section 108 loans", "Public grants and loans"]
      },
      {
        title: "Brownfield Financing",
        items: ["Brownfield financing", "Brownfield tax credits", "State incentive programs"]
      }
    ],
    highlight: "Structured $93M steel mill redevelopment using TIF and NMTC allocations.",
    ctaText: "Discuss Your Development",
    featuredProject: {
      location: "Cleveland, OH",
      value: "$93M",
      title: "Steel Mill Site Redevelopment",
      description: "Redevelopment of 120-acre former steel mill site",
      financing: ["TIF", "NMTC (two CDEs)", "Conventional"]
    }
  },
  {
    id: "international",
    title: "International Business Services",
    shortTitle: "International",
    icon: Globe,
    tagline: "Wholly-owned subsidiaries in India and China",
    description: "Global business consulting with wholly-owned subsidiaries in India and China, providing market entry strategy, transfer pricing, and international tax expertise.",
    stats: [
      { value: "India", label: "Subsidiary" },
      { value: "China", label: "Subsidiary" },
      { value: "Global", label: "Presence" },
    ],
    services: [
      {
        title: "Market Entry Strategy",
        items: ["Entry strategy for US, India, China", "Foreign Direct Investment", "International logistics"]
      },
      {
        title: "Transfer Pricing",
        items: ["Transfer pricing & documentation", "Foreign tax credit and limitation"]
      },
      {
        title: "Trade & Policy",
        items: ["Export/Import policy"]
      }
    ],
    highlight: "Partner Radhika Reddy brings 10 years of international banking experience from India.",
    ctaText: "Explore Global Opportunities",
  },
  {
    id: "real-estate",
    title: "Real Estate Development Finance",
    shortTitle: "Real Estate",
    icon: Home,
    tagline: "Complex project financing with proven results",
    description: "We bring together public and private financing sources to make complex real estate projects feasible. Our team has co-developed four properties totaling 170,000+ square feet in Cleveland.",
    stats: [
      { value: "4", label: "Properties Developed" },
      { value: "170K+", label: "Square Feet" },
      { value: "$2B+", label: "Transactions" },
    ],
    services: [
      {
        title: "Project Financing",
        items: ["Public-private partnerships", "Multi-layered project financing", "Economic development incentives"]
      },
      {
        title: "Feasibility & Planning",
        items: ["Feasibility studies", "Financial projections"]
      },
      {
        title: "Business Development",
        items: ["Business attraction and expansion"]
      }
    ],
    highlight: "Co-developed Ariel International Center, Distribution Center, Pearl Center, and Baker Electric Building.",
    ctaText: "Discuss Your Project",
    featuredProject: {
      location: "Grand Rapids, MI",
      value: "$10.6M",
      title: "Artist Live/Work Development",
      description: "23 live/work apartments with 12,410 sf commercial space",
      financing: ["NMTC", "Federal HTC", "State HTC", "Brownfield", "HOME Funds"]
    }
  },
  {
    id: "software",
    title: "CDe-Solution (NMTC Software)",
    shortTitle: "CDe-Solution (NMTC Software)",
    icon: Monitor,
    tagline: "Comprehensive web-based NMTC compliance software",
    description: "CDe-Solution is a comprehensive, cost-effective web-based software handling CDFI and IRS compliance, reporting, and sophisticated cash management with direct QEI tracing from multiple tier leveraged investors to multiple QLICIs.",
    stats: [
      { value: "CIIS", label: "Auto-Upload Approved" },
      { value: "Multi-CDE", label: "Management" },
      { value: "Nationwide", label: "CDE Users" },
    ],
    services: [
      {
        title: "CDFI & IRS Compliance",
        items: [
          "Electronic CIIS format file for automatic upload to CDFI Fund",
          "Automatic system triggers and alerts for IRS compliance",
          "Board member module with accountability tests",
          "Annual LIC accountability status verification alerts"
        ]
      },
      {
        title: "CDE & Investor Management",
        items: [
          "Multiple subsidiary CDEs and allocation years",
          "Allocation transfers to subsidiaries",
          "QEI tracing to NMTC claimants with date stamps",
          "Automated email notifications to investors and board members",
          "Leverage structure and commitment management"
        ]
      },
      {
        title: "QALICB & Project Management",
        items: [
          "QALICB qualification and census tract identification",
          "IRS percentage tests verification",
          "Electronic document storage for QALICB qualification",
          "Online QALICB pre-qualification and application form",
          "Project pipeline management"
        ]
      },
      {
        title: "Cash & Loan Management",
        items: [
          "Direct tracing of QEI proceeds to projects",
          "Multiple project draws and construction loans",
          "QALICB loan and equity repayment tracking",
          "Reinvestment deadline alerts",
          "Future funding needs planning"
        ]
      },
      {
        title: "Reporting & Integration",
        items: [
          "Reports for investors, QALICBs, CDEs, and board members",
          "CDFI and IRS report generation",
          "Task and document management systems",
          "Integration with loan software (customizable)",
          "Integration with GL packages (customizable)"
        ]
      }
    ],
    highlight: "Approved for automatic integration with CDFI Fund's CIIS system. Used by CDEs nationally for compliance and reporting.",
    ctaText: "Schedule a Demo",
    additionalInfo: {
      title: "Consulting Services",
      description: "We also provide assistance with establishing internal policies and procedures to ensure compliance with NMTC Program, including compliance with allocation agreements, CDFI reporting, and IRS regulations."
    }
  }
]

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(servicesDetailed[0].id)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)

  const currentService = servicesDetailed.find(s => s.id === activeService) || servicesDetailed[0]

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero-services.jpg" alt="Business consulting" fill className="object-cover" priority placeholder="blur" blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgIBAwQDAAAAAAAAAAAAAQIDBBEABSEGEhMxQVFh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEQAPQC0e1LVKtKMPZmjiU+izAZ/BWp7d1xsVufy1L8Ek/IYrw6/RGdOQrbSqhj3MpI+/o6sMLf/2Q==" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a365d]/75 via-[#1a365d]/60 to-[#2c5282]/50" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-4">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
              Comprehensive Finance & Advisory Services
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              From New Markets Tax Credits to international business consulting,
              we provide expert guidance backed by {companyInfo.stats.transactionValue} in transactions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#1a365d] py-5">
        <div className="container-custom">
          <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">6</div>
              <div className="text-xs md:text-sm text-gray-300">Service Areas</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">$2B+</div>
              <div className="text-xs md:text-sm text-gray-300">Transactions</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">$140M</div>
              <div className="text-xs md:text-sm text-gray-300">NMTC Allocations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Desktop: Left-Right Split Layout */}
      <section className="py-12 bg-white hidden lg:block">
        <div className="container-custom">
          <div className="flex gap-8">
            {/* Left Sidebar - Service Navigation */}
            <div className="w-80 flex-shrink-0">
              <div className="sticky top-24">
                <h2 className="text-sm font-semibold text-[#64748b] uppercase tracking-wider mb-4">
                  Select a Service
                </h2>
                <nav className="space-y-2">
                  {servicesDetailed.map((service) => {
                    const Icon = service.icon
                    const isActive = activeService === service.id
                    return (
                      <button
                        key={service.id}
                        onClick={() => setActiveService(service.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                          isActive
                            ? 'bg-[#1a365d] text-white shadow-lg'
                            : 'bg-[#f8fafc] text-[#475569] hover:bg-[#e2e8f0]'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isActive ? 'bg-[#d69e2e]' : 'bg-white'
                        }`}>
                          <Icon className={`w-5 h-5 ${isActive ? 'text-[#1a365d]' : 'text-[#1a365d]'}`} />
                        </div>
                        <div className="flex-grow min-w-0">
                          <div className={`font-semibold ${isActive ? 'text-white' : 'text-[#1a365d]'}`}>
                            {service.shortTitle}
                          </div>
                          <div className={`text-xs truncate ${isActive ? 'text-gray-300' : 'text-[#64748b]'}`}>
                            {service.title}
                          </div>
                        </div>
                        <ChevronRight className={`w-5 h-5 transition-transform ${isActive ? 'text-[#d69e2e]' : 'text-[#94a3b8]'}`} />
                      </button>
                    )
                  })}
                </nav>
              </div>
            </div>

            {/* Right Content Panel */}
            <div className="flex-grow">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentService.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Service Header */}
                  <div className="mb-8">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-[#1a365d] rounded-xl flex items-center justify-center">
                        <currentService.icon className="w-8 h-8 text-[#d69e2e]" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-[#1a365d]">{currentService.title}</h2>
                        <p className="text-[#d69e2e] font-medium">{currentService.tagline}</p>
                      </div>
                    </div>
                    <p className="text-lg text-[#475569] leading-relaxed">{currentService.description}</p>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {currentService.stats.map((stat, i) => (
                      <div key={i} className="bg-[#f8fafc] rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-[#1a365d]">{stat.value}</div>
                        <div className="text-sm text-[#64748b]">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Highlight Box */}
                  <div className="bg-gradient-to-r from-[#1a365d] to-[#2c5282] rounded-xl p-6 mb-8">
                    <div className="flex items-start gap-3">
                      <Zap className="w-6 h-6 text-[#d69e2e] flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-[#d69e2e] font-semibold uppercase tracking-wider mb-1">Key Highlight</div>
                        <p className="text-white">{currentService.highlight}</p>
                      </div>
                    </div>
                  </div>

                  {/* Featured Project */}
                  {currentService.featuredProject && (
                    <div className="bg-[#f8fafc] border border-gray-200 rounded-xl p-6 mb-8">
                      <div className="flex items-center gap-2 mb-4">
                        <Building2 className="w-5 h-5 text-[#d69e2e]" />
                        <h3 className="font-semibold text-[#1a365d]">Featured Project</h3>
                      </div>
                      <div className="flex flex-col md:flex-row md:items-start gap-4">
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 text-sm text-[#64748b] mb-1">
                            <MapPin className="w-4 h-4" />
                            {currentService.featuredProject.location}
                            <span className="font-semibold text-[#1a365d] ml-2">{currentService.featuredProject.value}</span>
                          </div>
                          <h4 className="text-lg font-semibold text-[#1a365d] mb-1">{currentService.featuredProject.title}</h4>
                          <p className="text-sm text-[#475569] mb-3">{currentService.featuredProject.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {currentService.featuredProject.financing.map((item, i) => (
                              <span key={i} className="text-xs bg-white text-[#1a365d] px-2.5 py-1 rounded-full border border-gray-200 font-medium">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                        <Link
                          href="/projects"
                          className="text-sm text-[#d69e2e] hover:text-[#ecc94b] font-medium flex items-center gap-1 whitespace-nowrap"
                        >
                          View All Projects
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Additional Info (for Software) */}
                  {currentService.additionalInfo && (
                    <div className="bg-[#f8fafc] border border-[#d69e2e]/30 rounded-xl p-6 mb-8">
                      <div className="flex items-center gap-2 mb-3">
                        <Briefcase className="w-5 h-5 text-[#d69e2e]" />
                        <h3 className="font-semibold text-[#1a365d]">{currentService.additionalInfo.title}</h3>
                      </div>
                      <p className="text-sm text-[#475569]">{currentService.additionalInfo.description}</p>
                    </div>
                  )}

                  {/* Services Grid */}
                  <div className="grid md:grid-cols-3 gap-6">
                    {currentService.services.map((serviceGroup, i) => (
                      <div key={i} className="bg-[#f8fafc] rounded-xl p-6 border border-gray-100">
                        <h3 className="font-semibold text-[#1a365d] mb-4 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#d69e2e]" />
                          {serviceGroup.title}
                        </h3>
                        <ul className="space-y-2">
                          {serviceGroup.items.map((item, j) => (
                            <li key={j} className="text-sm text-[#64748b] flex items-start gap-2">
                              <span className="w-1.5 h-1.5 bg-[#d69e2e] rounded-full mt-2 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-8 text-center">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-8 py-3 rounded-lg transition-all hover:-translate-y-1"
                    >
                      {currentService.ctaText}
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile: Accordion Layout */}
      <section className="py-8 bg-white lg:hidden">
        <div className="container-custom">
          <div className="space-y-4">
            {servicesDetailed.map((service) => {
              const Icon = service.icon
              const isExpanded = mobileExpanded === service.id
              return (
                <div key={service.id} className="bg-[#f8fafc] rounded-xl overflow-hidden">
                  {/* Accordion Header */}
                  <button
                    onClick={() => setMobileExpanded(isExpanded ? null : service.id)}
                    className="w-full flex items-center gap-4 p-4 text-left"
                  >
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      isExpanded ? 'bg-[#1a365d]' : 'bg-white'
                    }`}>
                      <Icon className={`w-6 h-6 ${isExpanded ? 'text-[#d69e2e]' : 'text-[#1a365d]'}`} />
                    </div>
                    <div className="flex-grow">
                      <div className="font-semibold text-[#1a365d]">{service.title}</div>
                      <div className="text-sm text-[#64748b]">{service.tagline}</div>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-[#64748b] transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`} />
                  </button>

                  {/* Accordion Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-6 space-y-4">
                          <p className="text-[#475569]">{service.description}</p>

                          {/* Stats */}
                          <div className="grid grid-cols-3 gap-2">
                            {service.stats.map((stat, i) => (
                              <div key={i} className="bg-white rounded-lg p-3 text-center">
                                <div className="text-lg font-bold text-[#1a365d]">{stat.value}</div>
                                <div className="text-xs text-[#64748b]">{stat.label}</div>
                              </div>
                            ))}
                          </div>

                          {/* Highlight */}
                          <div className="bg-[#1a365d] rounded-lg p-4">
                            <p className="text-sm text-white">{service.highlight}</p>
                          </div>

                          {/* Featured Project - Mobile */}
                          {service.featuredProject && (
                            <div className="bg-white border border-gray-200 rounded-lg p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <Building2 className="w-4 h-4 text-[#d69e2e]" />
                                <span className="text-xs font-semibold text-[#1a365d] uppercase">Featured Project</span>
                              </div>
                              <div className="flex items-center gap-2 text-xs text-[#64748b] mb-1">
                                <MapPin className="w-3 h-3" />
                                {service.featuredProject.location}
                                <span className="font-semibold text-[#1a365d]">{service.featuredProject.value}</span>
                              </div>
                              <h4 className="text-sm font-semibold text-[#1a365d] mb-1">{service.featuredProject.title}</h4>
                              <p className="text-xs text-[#475569] mb-2">{service.featuredProject.description}</p>
                              <div className="flex flex-wrap gap-1">
                                {service.featuredProject.financing.slice(0, 3).map((item, i) => (
                                  <span key={i} className="text-[10px] bg-[#f8fafc] text-[#1a365d] px-2 py-0.5 rounded-full border border-gray-200">
                                    {item}
                                  </span>
                                ))}
                                {service.featuredProject.financing.length > 3 && (
                                  <span className="text-[10px] text-[#64748b]">+{service.featuredProject.financing.length - 3} more</span>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Additional Info - Mobile */}
                          {service.additionalInfo && (
                            <div className="bg-white border border-[#d69e2e]/30 rounded-lg p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <Briefcase className="w-4 h-4 text-[#d69e2e]" />
                                <span className="text-xs font-semibold text-[#1a365d]">{service.additionalInfo.title}</span>
                              </div>
                              <p className="text-xs text-[#475569]">{service.additionalInfo.description}</p>
                            </div>
                          )}

                          {/* Services */}
                          {service.services.map((serviceGroup, i) => (
                            <div key={i} className="bg-white rounded-lg p-4">
                              <h4 className="font-medium text-[#1a365d] mb-2 text-sm">{serviceGroup.title}</h4>
                              <ul className="space-y-1">
                                {serviceGroup.items.map((item, j) => (
                                  <li key={j} className="text-xs text-[#64748b] flex items-start gap-2">
                                    <span className="w-1 h-1 bg-[#d69e2e] rounded-full mt-1.5 flex-shrink-0" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}

                          {/* CTA */}
                          <Link
                            href="/contact"
                            className="block w-full text-center bg-[#d69e2e] text-[#1a365d] font-semibold py-3 rounded-lg"
                          >
                            {service.ctaText}
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 bg-[#f8fafc]">
        <div className="container-custom">
          <div className="bg-gradient-to-br from-[#1a365d] to-[#2c5282] rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Our team will help you identify the right combination of financing tools
              and incentives for your specific project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-8 py-3.5 rounded-lg transition-all hover:-translate-y-1"
            >
              Schedule a Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
