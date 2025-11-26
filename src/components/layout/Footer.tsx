import { companyInfo } from "@/data/siteData"

export default function Footer() {
  return (
    <footer className="bg-[#1a365d] text-white">
      <div className="container-custom py-6">
        <p className="text-gray-400 text-sm text-center">
          &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
