"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import {
  MapPin,
  DollarSign,
  ChevronDown,
  Building2,
  Factory,
  Store,
  Landmark,
  TrendingUp,
  Calendar,
  Layers,
  ArrowRight,
  Star,
  CheckCircle2
} from "lucide-react"
import { projects, projectCategories, totalProjectValue, propertiesDeveloped } from "@/data/siteData"
import { cn } from "@/lib/utils"

// Category configuration with colors and icons
const categoryConfig: Record<string, { color: string; bgColor: string; borderColor: string; icon: React.ReactNode; gradient: string }> = {
  "Mixed-Use": {
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    icon: <Building2 className="w-5 h-5" />,
    gradient: "from-blue-500/20 to-blue-600/5"
  },
  "Industrial": {
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    icon: <Factory className="w-5 h-5" />,
    gradient: "from-orange-500/20 to-orange-600/5"
  },
  "Commercial": {
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    icon: <Store className="w-5 h-5" />,
    gradient: "from-emerald-500/20 to-emerald-600/5"
  },
  "Institutional": {
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    icon: <Landmark className="w-5 h-5" />,
    gradient: "from-purple-500/20 to-purple-600/5"
  },
}

// Featured projects (highest value)
const featuredProjects = projects
  .sort((a, b) => b.valueNum - a.valueNum)
  .slice(0, 2)

const featuredProjectIds = featuredProjects.map(p => p.id)

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [expandedProject, setExpandedProject] = useState<number | null>(null)

  const filteredProjects = activeCategory === "all"
    ? projects.filter(p => !featuredProjectIds.includes(p.id))
    : projects.filter(p => p.category === activeCategory && !featuredProjectIds.includes(p.id))

  const formatValue = (num: number) => {
    if (num >= 1000000000) return `$${(num / 1000000000).toFixed(1)}B`
    if (num >= 1000000) return `$${(num / 1000000).toFixed(0)}M`
    return `$${num.toLocaleString()}`
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero-projects.jpg" alt="Real estate development" fill className="object-cover" priority placeholder="blur" blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgIBAwQDAAAAAAAAAAAAAQIDBBEABSEGEhMxQVFh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEQAPQC1e1LVKtKMPZmjiU+izAZ/BWp7d1xsVufy1L8Ek/IYrw6/RGdORrbSqhj3MpI+/o6scLf/2Q==" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a365d]/70 via-[#1a365d]/50 to-[#2c5282]/40" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-4">
              Our Portfolio
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Project Experience
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Over {formatValue(totalProjectValue)} in projects across mixed-use developments,
              industrial redevelopment, commercial real estate, and institutional facilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar - Below Hero */}
      <section className="bg-[#1a365d] py-5">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
            {projectCategories.filter(c => c.id !== "all").map((cat) => {
              const config = categoryConfig[cat.id]
              return (
                <div key={cat.id}>
                  <div className="text-2xl md:text-3xl font-bold text-[#d69e2e]">{cat.count}</div>
                  <div className="text-xs md:text-sm text-gray-300">{cat.name} Projects</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-10 bg-gradient-to-b from-[#f8fafc] to-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-3">
              <Star className="w-4 h-4" />
              Flagship Projects
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a365d] mb-4">
              Major Development Achievements
            </h2>
            <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
              Our most impactful projects showcasing complex financing structures and transformative community development.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => {
              const config = categoryConfig[project.category]
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border-2 transition-all hover:shadow-2xl",
                    config?.borderColor || "border-gray-200"
                  )}
                >
                  {/* Gradient Background */}
                  <div className={cn("absolute inset-0 bg-gradient-to-br", config?.gradient || "from-gray-100 to-white")} />

                  {/* Featured Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="inline-flex items-center gap-1.5 bg-[#d69e2e] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      <Star className="w-3.5 h-3.5" fill="currentColor" />
                      FEATURED
                    </span>
                  </div>

                  <div className="relative p-8">
                    {/* Category & Location */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1 rounded-full",
                        config?.bgColor, config?.color
                      )}>
                        {config?.icon}
                        {project.category}
                      </span>
                      <span className="flex items-center gap-1 text-[#64748b] text-sm">
                        <MapPin className="w-4 h-4" />
                        {project.location}
                      </span>
                    </div>

                    {/* Title & Value */}
                    <h3 className="text-2xl font-bold text-[#1a365d] mb-2">
                      {project.title}
                    </h3>
                    <div className="inline-flex items-center gap-2 text-3xl font-bold text-[#d69e2e] mb-4">
                      <DollarSign className="w-7 h-7" />
                      {project.value}
                    </div>

                    {/* Description */}
                    <p className="text-[#475569] leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Financing Structure */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-[#1a365d] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        Financing Structure
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.financing.map((item, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 text-xs bg-white text-[#475569] px-3 py-1.5 rounded-full border border-gray-200 shadow-sm"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Additional Details */}
                    {project.details && (
                      <div className="mt-4 p-4 bg-white/60 rounded-lg border border-gray-100">
                        <p className="text-sm text-[#64748b] italic">
                          {project.details}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* All Projects Section */}
      <section className="py-10 bg-white">
        <div className="container-custom">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a365d] mb-3">
              Complete Project Portfolio
            </h2>
            <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
              Browse our comprehensive portfolio of successful financing projects across multiple sectors.
            </p>
          </motion.div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {projectCategories.map((cat) => {
              const config = categoryConfig[cat.id]
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2",
                    isActive
                      ? cat.id === "all"
                        ? "bg-[#1a365d] text-white"
                        : cn(config?.bgColor, config?.color, "ring-2", config?.borderColor?.replace("border-", "ring-"))
                      : "bg-[#f8fafc] text-[#64748b] hover:bg-[#1a365d]/10"
                  )}
                >
                  {cat.id !== "all" && config?.icon}
                  {cat.name}
                  <span className={cn(
                    "text-sm px-2 py-0.5 rounded-full",
                    isActive ? "bg-white/20" : "bg-gray-200"
                  )}>
                    {cat.id === "all" ? projects.length - 2 : projects.filter(p => p.category === cat.id && !featuredProjectIds.includes(p.id)).length}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Projects Grid */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const config = categoryConfig[project.category]
                const isExpanded = expandedProject === project.id

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className={cn(
                      "group relative overflow-hidden rounded-xl border-l-4 bg-[#f8fafc] hover:shadow-xl transition-all",
                      config?.borderColor?.replace("border-", "border-l-") || "border-l-gray-300"
                    )}
                  >
                    {/* Gradient Overlay */}
                    <div className={cn(
                      "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br",
                      config?.gradient || "from-gray-100 to-white"
                    )} />

                    <div
                      className="relative p-6 cursor-pointer"
                      onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                    >
                      {/* Header Row */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "inline-flex items-center justify-center w-8 h-8 rounded-lg",
                            config?.bgColor, config?.color
                          )}>
                            {config?.icon}
                          </span>
                          <span className={cn("text-xs font-medium uppercase tracking-wider", config?.color)}>
                            {project.category}
                          </span>
                        </div>
                        <ChevronDown
                          className={cn(
                            "w-5 h-5 text-[#64748b] transition-transform",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-[#1a365d] mb-2 line-clamp-2 group-hover:text-[#2c5282] transition-colors">
                        {project.title}
                      </h3>

                      {/* Meta Info */}
                      <div className="flex items-center gap-4 text-sm text-[#64748b] mb-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {project.location}
                        </span>
                      </div>

                      {/* Value Badge */}
                      <div className="inline-flex items-center gap-1.5 bg-[#1a365d] text-white text-lg font-bold px-4 py-2 rounded-lg mb-3">
                        <DollarSign className="w-5 h-5 text-[#d69e2e]" />
                        {project.value}
                      </div>

                      {/* Description Preview */}
                      <p className={cn(
                        "text-[#64748b] text-sm",
                        !isExpanded && "line-clamp-2"
                      )}>
                        {project.description}
                      </p>

                      {/* Financing Preview (collapsed) */}
                      {!isExpanded && project.financing.length > 0 && (
                        <div className="mt-3 flex items-center gap-2">
                          <span className="text-xs text-[#64748b]">Financing:</span>
                          <span className="text-xs bg-white text-[#475569] px-2 py-1 rounded border border-gray-200">
                            {project.financing[0]}
                          </span>
                          {project.financing.length > 1 && (
                            <span className="text-xs text-[#d69e2e] font-medium">
                              +{project.financing.length - 1} more
                            </span>
                          )}
                        </div>
                      )}

                      {/* Expanded Content */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-4 pt-4 border-t border-gray-200"
                          >
                            <h4 className="text-sm font-semibold text-[#1a365d] mb-3 flex items-center gap-2">
                              <Layers className="w-4 h-4" />
                              Complete Financing Structure
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {project.financing.map((item, i) => (
                                <span
                                  key={i}
                                  className="inline-flex items-center gap-1 text-xs bg-white text-[#475569] px-3 py-1.5 rounded-full border border-gray-200"
                                >
                                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                  {item}
                                </span>
                              ))}
                            </div>
                            {project.details && (
                              <p className="mt-4 text-sm text-[#64748b] bg-white p-3 rounded-lg border border-gray-100">
                                {project.details}
                              </p>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Properties Developed Section */}
      <section className="py-10 bg-gradient-to-b from-white to-[#f8fafc]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 text-[#d69e2e] font-semibold text-sm uppercase tracking-wider mb-3">
              <Building2 className="w-4 h-4" />
              Our Properties
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a365d] mb-4">
              Properties Developed by Ariel
            </h2>
            <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
              In addition to financing consulting, we have successfully developed and own multiple properties in Cleveland.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {propertiesDeveloped.map((property, index) => (
              <motion.div
                key={property.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100"
              >
                {/* Property Icon Header */}
                <div className="relative h-32 bg-gradient-to-br from-[#1a365d] to-[#2c5282] flex items-center justify-center">
                  <Building2 className="w-16 h-16 text-white/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-[#d69e2e]">{property.size}</span>
                  </div>
                  {property.type && (
                    <span className="absolute top-3 right-3 text-xs bg-white/20 text-white px-2 py-1 rounded">
                      {property.type}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#1a365d] mb-2">
                    {property.name}
                  </h3>

                  {property.location && (
                    <p className="flex items-center gap-1 text-sm text-[#64748b] mb-2">
                      <MapPin className="w-3.5 h-3.5" />
                      {property.location}
                    </p>
                  )}

                  <p className="flex items-center gap-1 text-sm text-[#64748b] mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    Developed in {property.year}
                  </p>

                  <p className="text-sm text-[#475569] line-clamp-3">
                    {property.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 bg-[#1a365d]">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <TrendingUp className="w-12 h-12 text-[#d69e2e] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Our team has the expertise to structure complex financing
              for your real estate or economic development project.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#d69e2e] hover:bg-[#ecc94b] text-[#1a365d] font-semibold px-8 py-4 rounded-lg transition-all hover:-translate-y-1 group"
            >
              Discuss Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}
