"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  CheckCircle,
  Building2,
  ArrowRight,
  Award,
  Users
} from "lucide-react"
import { partners, companyInfo } from "@/data/siteData"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would send to an API
    console.log("Form submitted:", formData)
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero-contact.jpg" alt="Business communication" fill className="object-cover" priority placeholder="blur" blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgIBAwQDAAAAAAAAAAAAAQIDBBEABSEGEhMxQVFh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEQAPQC0e1rVKtKMPZmjiU+izAZ/BWp7d1xsVufy1L8Ek/IYrw6/RGdOQrbSqhj3MpI+/o6vcLf/2Q==" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a365d]/70 via-[#1a365d]/50 to-[#2c5282]/40" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Let&apos;s Discuss Your Project
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Connect with our team of experts who bring 70+ years of combined experience
              in finance, tax, and economic development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar - Below Hero */}
      <section className="bg-[#1a365d] py-5">
        <div className="container-custom">
          <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">70+</div>
              <div className="text-xs md:text-sm text-gray-300">Years Combined</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">$2B+</div>
              <div className="text-xs md:text-sm text-gray-300">Transactions</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">3</div>
              <div className="text-xs md:text-sm text-gray-300">Expert Partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Expertise Section */}
      <section className="py-10 bg-gradient-to-b from-[#f8fafc] to-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-3">
              <Users className="w-4 h-4" />
              Our Leadership
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a365d] mb-4">
              Connect With Our Partners
            </h2>
            <p className="text-lg text-[#64748b] max-w-3xl mx-auto">
              Our partners bring exceptional credentials—Attorney, CPA, MA-Tax, MBA, and Engineer—with
              deep expertise in finance, tax, public-private partnerships, economic development,
              international business, and IT.
            </p>
          </motion.div>

          {/* Partner Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden group"
              >
                {/* Partner Header */}
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Photo */}
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#f8fafc] flex-shrink-0">
                      <Image
                        src={partner.image}
                        alt={partner.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Info */}
                    <div className="flex-grow min-w-0">
                      <h3 className="font-bold text-[#1a365d] text-lg">{partner.name}</h3>
                      <p className="text-sm text-[#d69e2e] font-medium">{partner.credentials}</p>
                      <p className="text-sm text-[#64748b]">{partner.title}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Award className="w-3.5 h-3.5 text-[#d69e2e]" />
                        <span className="text-xs text-[#64748b]">{partner.experience} experience</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="px-6 pb-4 space-y-2">
                  <a
                    href={`mailto:${partner.email}`}
                    className="flex items-center gap-3 text-sm text-[#475569] hover:text-[#d69e2e] transition-colors p-2 rounded-lg hover:bg-[#f8fafc]"
                  >
                    <div className="w-8 h-8 bg-[#1a365d]/5 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-[#1a365d]" />
                    </div>
                    <span className="truncate">{partner.email}</span>
                  </a>
                  <a
                    href={`tel:${partner.phone}`}
                    className="flex items-center gap-3 text-sm text-[#475569] hover:text-[#d69e2e] transition-colors p-2 rounded-lg hover:bg-[#f8fafc]"
                  >
                    <div className="w-8 h-8 bg-[#1a365d]/5 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-[#1a365d]" />
                    </div>
                    <span>{partner.phone}</span>
                  </a>
                  {partner.cell && (
                    <a
                      href={`tel:${partner.cell}`}
                      className="flex items-center gap-3 text-sm text-[#475569] hover:text-[#d69e2e] transition-colors p-2 rounded-lg hover:bg-[#f8fafc]"
                    >
                      <div className="w-8 h-8 bg-[#1a365d]/5 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4 text-[#1a365d]" />
                      </div>
                      <span>Cell: {partner.cell}</span>
                    </a>
                  )}
                </div>

                {/* View Profile Link */}
                <div className="border-t border-gray-100">
                  <Link
                    href="/team"
                    className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#1a365d] hover:bg-[#f8fafc] hover:text-[#d69e2e] transition-all group"
                  >
                    View Full Profile
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Office Section */}
      <section className="py-10 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Office Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <h2 className="text-2xl font-bold text-[#1a365d] mb-6">
                Our Office
              </h2>

              {/* Office Card */}
              <div className="bg-[#f8fafc] rounded-xl p-6 mb-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#1a365d] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1a365d] mb-1">Ariel International Center</h3>
                    <p className="text-sm text-[#64748b]">1163 East 40th Street, Ste 201</p>
                    <p className="text-sm text-[#64748b]">Cleveland, OH 44114</p>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-[#1a365d]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#64748b]">Phone</p>
                      <a href="tel:216-344-9441" className="text-sm text-[#1a365d] hover:text-[#d69e2e]">(216) 344-9441</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-[#1a365d]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#64748b]">Email</p>
                      <a href="mailto:rr@arielventures.com" className="text-sm text-[#1a365d] hover:text-[#d69e2e]">rr@arielventures.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-[#1a365d]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#64748b]">Business Hours</p>
                      <p className="text-sm text-[#1a365d]">Mon - Fri: 9am - 5pm EST</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Highlights */}
              <div className="bg-[#1a365d] rounded-xl p-6">
                <h3 className="font-semibold text-white mb-4">Why Work With Us</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#d69e2e] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">100% Women-owned & minority firm</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#d69e2e] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">$140M in NMTC allocations secured</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#d69e2e] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">Proprietary NMTC compliance software</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#d69e2e] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">International subsidiaries in India & China</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-[#f8fafc] rounded-2xl p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle className="w-16 h-16 text-[#059669] mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-[#1a365d] mb-4">
                      Thank You!
                    </h3>
                    <p className="text-[#64748b] mb-6">
                      We&apos;ve received your message and will get back to you within 1-2 business days.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({ name: "", email: "", phone: "", company: "", projectType: "", message: "" })
                      }}
                      className="text-[#1a365d] hover:text-[#d69e2e] font-medium"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-[#1a365d] mb-2">
                      Send Us a Message
                    </h2>
                    <p className="text-[#64748b] mb-6">
                      Tell us about your project and we&apos;ll connect you with the right partner.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-[#475569] mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#d69e2e] focus:ring-2 focus:ring-[#d69e2e]/20 outline-none transition-all"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-[#475569] mb-2">
                            Email *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#d69e2e] focus:ring-2 focus:ring-[#d69e2e]/20 outline-none transition-all"
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-[#475569] mb-2">
                            Phone
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#d69e2e] focus:ring-2 focus:ring-[#d69e2e]/20 outline-none transition-all"
                            placeholder="(xxx) xxx-xxxx"
                          />
                        </div>
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium text-[#475569] mb-2">
                            Company/Organization
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#d69e2e] focus:ring-2 focus:ring-[#d69e2e]/20 outline-none transition-all"
                            placeholder="Company name"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="projectType" className="block text-sm font-medium text-[#475569] mb-2">
                          Project Type
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#d69e2e] focus:ring-2 focus:ring-[#d69e2e]/20 outline-none transition-all bg-white"
                        >
                          <option value="">Select a project type</option>
                          <option value="nmtc">New Markets Tax Credits (NMTC)</option>
                          <option value="tax-credits">Tax Credit Financing</option>
                          <option value="economic-dev">Economic Development Finance</option>
                          <option value="international">International Business</option>
                          <option value="real-estate">Real Estate Development</option>
                          <option value="software">NMTC Software (CDe-Solution)</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-[#475569] mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#d69e2e] focus:ring-2 focus:ring-[#d69e2e]/20 outline-none transition-all resize-none"
                          placeholder="Tell us about your project..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-8 py-3.5 rounded-lg transition-all hover:-translate-y-1"
                      >
                        Send Message
                        <Send className="w-5 h-5" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
