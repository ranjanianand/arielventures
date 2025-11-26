"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { companyInfo } from "@/data/siteData"

const stats = [
  {
    value: "2.0",
    prefix: "$",
    suffix: "B+",
    label: "Transaction Value",
    description: "In public-private finance",
  },
  {
    value: "70",
    suffix: "+",
    label: "Years Experience",
    description: "Combined partner expertise",
  },
  {
    value: "140",
    prefix: "$",
    suffix: "M",
    label: "NMTC Allocations",
    description: "Secured since 2003",
  },
  {
    value: "750",
    prefix: "$",
    suffix: "M+",
    label: "CDEs Assisted",
    description: "In NMTC allocations",
  },
]

function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: string; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const numValue = parseFloat(value)

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = numValue / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= numValue) {
          setDisplayValue(numValue)
          clearInterval(timer)
        } else {
          setDisplayValue(current)
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [isInView, numValue])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{displayValue.toFixed(numValue % 1 !== 0 ? 1 : 0)}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="relative py-12 lg:py-16 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a365d] mb-2">
                <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="text-lg font-semibold text-[#475569] mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-[#64748b]">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative line */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[#d69e2e] rounded-full" />
    </section>
  )
}
