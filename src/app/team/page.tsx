"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import {
  Mail,
  Phone,
  Award,
  Briefcase,
  GraduationCap,
  Building2,
  ChevronDown,
  Users,
  Globe,
  FileText,
  Heart
} from "lucide-react"

// Extended partner data from siteInfo.docx
const partnersDetailed = [
  {
    id: 1,
    name: "Radhika Reddy",
    title: "Partner & Founder",
    credentials: "MBA, MA-Tax",
    image: "/Radhika13.jpg",
    experience: "35 years",
    tagline: "National expert in New Markets Tax Credits and founder of Ariel Ventures",
    phone: "216-344-9441",
    cell: "216-577-2420",
    email: "rr@arielventures.com",
    overview: "Radhika Reddy has 35 years of experience, including 25 years in USA in the areas of economic development finance, real estate development and finance, international business, and other business advisory services, and 10 years in India as an international banker. Ms. Reddy is the founder of Ariel Ventures, LLC (2001) and has gained national recognition as an expert in the New Markets Tax Credit (NMTC) area.",
    highlights: [
      "Founder of Ariel Ventures, LLC (2001)",
      "Pioneered first comprehensive NMTC compliance software (2003)",
      "Co-developed 4 properties totaling 170,000+ sq ft in Cleveland",
      "Secured $140 million in NMTC allocations since 2003",
      "Facilitated over $2 billion in public-private finance transactions"
    ],
    companies: [
      "Ariel Ventures, LLC (2001)",
      "Ariel International Center, LLC (2010)",
      "Ariel Economic Development Fund, LLC (2010)",
      "Ariel Distribution Center, LLC (2013)",
      "Ariel Pearl Center, LLC (2016)"
    ],
    awards: [
      "E&Y 'Entrepreneur of the Year' Award Finalist (2014)",
      "Smart Business 'Women Who Excel' Award Finalist (2014)",
      "Crain's Women of Note (2014)",
      "Leadership Cleveland Class of 2009",
      "CREW Cleveland Leadership Award (2007)",
      "International Business Woman of the Year - Northeast Ohio (2002)",
      "Inside Business Athena Award Finalist (2009, 2003)"
    ],
    boards: [
      "Ohio Governor's Asian American Advisory Board",
      "New Markets Tax Credit Coalition (DC)",
      "Global Cleveland",
      "India Ohio Chamber of Commerce",
      "The International Entrepreneurs (TiE Ohio)",
      "Northeast Ohio International Business Network",
      "Asian Services in Action"
    ],
    education: [
      "MBA in Finance & MIS - Case Western Reserve University",
      "Masters in Accounting/Taxation - Cleveland State University"
    ],
    publications: "Published author on international tax topics. Her article on 'Global tax incentives for renewable energy (2001)' was published in national tax magazines and textbooks, and presented at the Asian Pacific Conference on International Accounting in Brazil to 350 delegates from 40 countries."
  },
  {
    id: 2,
    name: "Lynn Selzer",
    title: "Partner",
    credentials: "CPA, Attorney, MBA",
    image: "/Lynn14.jpg",
    experience: "17 years",
    tagline: "Former KPMG Managing Director with expertise in international tax and NMTC compliance",
    phone: "216-344-9442",
    cell: "216-559-3411",
    email: "ls@arielventures.com",
    overview: "Ms. Selzer has 17 years of experience in international business and tax, business law, finance, manufacturing, and wholesale distribution. Prior to joining Ariel Ventures, Ms. Selzer provided international tax consulting services as a Managing Director at KPMG LLP for 13 years.",
    highlights: [
      "Former Managing Director at KPMG LLP (13 years)",
      "Expert in global transfer pricing and documentation",
      "Member of KPMG's elite Quality Review Process team",
      "NMTC deal structuring and financial modeling specialist",
      "IRS, CDFI, and Investor compliance expert"
    ],
    expertise: [
      "NMTC consulting and compliance",
      "Deal structuring and financial modeling",
      "Global transfer pricing",
      "International tax consulting",
      "IRS, CDFI, Investor compliance and reporting",
      "Multinational restructuring",
      "Cross-border financing",
      "Intangible migration strategies"
    ],
    kpmgRole: "During her 13 years at KPMG, Ms. Selzer performed complex analyses applying tax laws to optimize financial results while complying with US and international tax laws. She was a member of the firm's elite 'Quality Review Process' team, which sets and monitors quality standards. Her unique role was to field all worldwide questions regarding the interpretation and operation of US tax laws pertinent to inter-company transactions.",
    education: [
      "CPA - Certified Public Accountant",
      "Attorney at Law",
      "MBA - Master of Business Administration"
    ]
  },
  {
    id: 3,
    name: "Irene Zawadiwsky",
    title: "Partner",
    credentials: "MBA, BChE",
    image: "/Irene14.jpg",
    experience: "20+ years",
    tagline: "Real estate development finance expert with engineering background",
    phone: "216-344-9447",
    cell: "216-533-9341",
    email: "iz@arielventures.com",
    overview: "Ms. Zawadiwsky brings over 20 years of experience in real estate and economic development. Her unique combination of engineering background (Chemical Engineering) with business expertise (MBA) enables her to analyze complex projects from both technical and financial perspectives.",
    highlights: [
      "20+ years in real estate development finance",
      "Chemical Engineering degree provides technical analysis skills",
      "Expert in public-private partnerships",
      "Multi-layered project financing specialist",
      "Economic development incentives expert"
    ],
    expertise: [
      "Real estate development finance",
      "Economic development projects",
      "Public-private partnerships",
      "Multi-layered project financing",
      "Feasibility studies",
      "Financial projections",
      "Business attraction and expansion"
    ],
    education: [
      "MBA - Master of Business Administration",
      "BChE - Bachelor of Chemical Engineering"
    ]
  }
]

export default function TeamPage() {
  const [expandedPartners, setExpandedPartners] = useState<Set<number>>(new Set())

  const togglePartner = (partnerId: number) => {
    setExpandedPartners(prev => {
      const newSet = new Set(prev)
      if (newSet.has(partnerId)) {
        newSet.delete(partnerId)
      } else {
        newSet.add(partnerId)
      }
      return newSet
    })
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero-team.jpg" alt="Professional team" fill className="object-cover" priority placeholder="blur" blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgIBAwQDAAAAAAAAAAAAAQIDBBEABSEGEhMxQVFh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEQAPQC1e0rVa1GMvZmjiU+izAZ/BWp7d1xsVufy1L8Ek/IYrw6/RGdOQq7Sqhj3MpI+/o6rcLb/2Q==" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a365d]/75 via-[#1a365d]/60 to-[#2c5282]/50" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-4">
              Leadership Team
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
              70+ Years of Combined Excellence
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Our partners bring exceptional credentials—Attorney, CPA, MA-Tax, MBA, and Engineer—with
              deep expertise in finance, tax, law, international business, and economic development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-[#1a365d] py-5">
        <div className="container-custom">
          <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">3</div>
              <div className="text-xs md:text-sm text-gray-300">Expert Partners</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">70+</div>
              <div className="text-xs md:text-sm text-gray-300">Years Combined</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">$2B+</div>
              <div className="text-xs md:text-sm text-gray-300">Transactions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members - Expandable Cards */}
      <section className="py-12 bg-gradient-to-b from-white to-[#f8fafc]">
        <div className="container-custom">
          <div className="space-y-8">
            {partnersDetailed.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                {/* Card Header - Always Visible */}
                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Photo */}
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden bg-[#f8fafc] mx-auto md:mx-0">
                        <Image
                          src={partner.image}
                          alt={partner.name}
                          width={160}
                          height={160}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>

                    {/* Basic Info */}
                    <div className="flex-grow text-center md:text-left">
                      <h2 className="text-2xl md:text-3xl font-bold text-[#1a365d] mb-1">
                        {partner.name}
                      </h2>
                      <p className="text-lg text-[#d69e2e] font-medium mb-1">{partner.title}</p>
                      <p className="text-[#64748b] text-sm mb-3">{partner.credentials} • {partner.experience} experience</p>
                      <p className="text-[#475569] mb-4">{partner.tagline}</p>

                      {/* Contact Info */}
                      <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                        <a
                          href={`mailto:${partner.email}`}
                          className="flex items-center gap-1.5 text-[#1a365d] hover:text-[#d69e2e] transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          {partner.email}
                        </a>
                        <a
                          href={`tel:${partner.phone}`}
                          className="flex items-center gap-1.5 text-[#1a365d] hover:text-[#d69e2e] transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          {partner.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* View Details Button */}
                <div className="border-t border-gray-100">
                  <button
                    onClick={() => togglePartner(partner.id)}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-all ${
                      expandedPartners.has(partner.id)
                        ? 'bg-[#1a365d] text-white'
                        : 'text-[#1a365d] hover:bg-[#f8fafc]'
                    }`}
                  >
                    {expandedPartners.has(partner.id) ? 'Hide Details' : 'View Full Profile'}
                    <ChevronDown className={`w-4 h-4 transition-transform ${
                      expandedPartners.has(partner.id) ? 'rotate-180' : ''
                    }`} />
                  </button>
                </div>

                {/* Expanded Content - All Sections */}
                <AnimatePresence>
                  {expandedPartners.has(partner.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 md:p-8 bg-[#f8fafc] border-t border-gray-100 space-y-6">
                        {/* Overview Section */}
                        <div>
                          <h4 className="font-semibold text-[#1a365d] mb-3 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-[#d69e2e]" />
                            Overview
                          </h4>
                          <p className="text-[#475569] leading-relaxed mb-4">{partner.overview}</p>
                          {partner.highlights && (
                            <div className="bg-white rounded-lg p-4 border border-gray-100">
                              <h5 className="font-medium text-[#1a365d] mb-2 text-sm">Key Highlights</h5>
                              <ul className="space-y-1.5">
                                {partner.highlights.map((item, i) => (
                                  <li key={i} className="text-sm text-[#64748b] flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 bg-[#d69e2e] rounded-full mt-2 flex-shrink-0" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {/* Experience Section */}
                        <div>
                          <h4 className="font-semibold text-[#1a365d] mb-3 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-[#d69e2e]" />
                            {partner.companies ? 'Experience & Companies' : 'Experience & Expertise'}
                          </h4>
                          <div className="grid md:grid-cols-2 gap-4">
                            {partner.kpmgRole && (
                              <div className="bg-white rounded-lg p-4 border border-gray-100 md:col-span-2">
                                <h5 className="font-medium text-[#1a365d] mb-2 text-sm">Prior Experience - KPMG LLP</h5>
                                <p className="text-sm text-[#64748b] leading-relaxed">{partner.kpmgRole}</p>
                              </div>
                            )}
                            {partner.companies && (
                              <div className="bg-white rounded-lg p-4 border border-gray-100">
                                <h5 className="font-medium text-[#1a365d] mb-2 text-sm flex items-center gap-2">
                                  <Building2 className="w-4 h-4 text-[#d69e2e]" />
                                  Companies Founded
                                </h5>
                                <ul className="space-y-1.5">
                                  {partner.companies.map((company, i) => (
                                    <li key={i} className="text-sm text-[#64748b] flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 bg-[#1a365d] rounded-full mt-2 flex-shrink-0" />
                                      {company}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {partner.expertise && (
                              <div className="bg-white rounded-lg p-4 border border-gray-100">
                                <h5 className="font-medium text-[#1a365d] mb-2 text-sm">Areas of Expertise</h5>
                                <div className="flex flex-wrap gap-2">
                                  {partner.expertise.map((exp, i) => (
                                    <span key={i} className="text-xs bg-[#f8fafc] text-[#475569] px-2.5 py-1 rounded-full border border-gray-200">
                                      {exp}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                            {partner.publications && (
                              <div className="bg-white rounded-lg p-4 border border-gray-100 md:col-span-2">
                                <h5 className="font-medium text-[#1a365d] mb-2 text-sm">Publications & Speaking</h5>
                                <p className="text-sm text-[#64748b] leading-relaxed">{partner.publications}</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Recognition Section */}
                        <div>
                          <h4 className="font-semibold text-[#1a365d] mb-3 flex items-center gap-2">
                            <Award className="w-5 h-5 text-[#d69e2e]" />
                            {partner.awards ? 'Awards & Recognition' : 'Education'}
                          </h4>
                          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {partner.awards && (
                              <div className="bg-white rounded-lg p-4 border border-gray-100">
                                <h5 className="font-medium text-[#1a365d] mb-2 text-sm">Awards</h5>
                                <ul className="space-y-1.5">
                                  {partner.awards.map((award, i) => (
                                    <li key={i} className="text-sm text-[#64748b] flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 bg-[#d69e2e] rounded-full mt-2 flex-shrink-0" />
                                      {award}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {partner.boards && (
                              <div className="bg-white rounded-lg p-4 border border-gray-100">
                                <h5 className="font-medium text-[#1a365d] mb-2 text-sm flex items-center gap-2">
                                  <Users className="w-4 h-4 text-[#d69e2e]" />
                                  Board Memberships
                                </h5>
                                <ul className="space-y-1.5">
                                  {partner.boards.map((board, i) => (
                                    <li key={i} className="text-sm text-[#64748b] flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 bg-[#1a365d] rounded-full mt-2 flex-shrink-0" />
                                      {board}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {partner.education && (
                              <div className="bg-white rounded-lg p-4 border border-gray-100">
                                <h5 className="font-medium text-[#1a365d] mb-2 text-sm flex items-center gap-2">
                                  <GraduationCap className="w-4 h-4 text-[#d69e2e]" />
                                  Education
                                </h5>
                                <ul className="space-y-1.5">
                                  {partner.education.map((edu, i) => (
                                    <li key={i} className="text-sm text-[#64748b] flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 bg-[#1a365d] rounded-full mt-2 flex-shrink-0" />
                                      {edu}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
              <span className="text-xs text-[#d69e2e] font-semibold uppercase tracking-wider">Giving Back</span>
              <h3 className="text-xl font-bold text-[#1a365d] mb-2">
                Ray of Light International, Inc.
              </h3>
              <p className="text-[#64748b]">
                Co-founded by the partners of Ariel Ventures in 1997 to provide food, clothing, shelter,
                medicine and education for destitute women, children and the aged, with a focus on third world countries.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 bg-gradient-to-br from-[#1a365d] to-[#2c5282]">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Work With Our Team?
          </h2>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">
            Let our experienced partners help you navigate complex financing structures
            and maximize your project&apos;s potential.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-8 py-3.5 rounded-lg transition-all hover:-translate-y-1"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  )
}
