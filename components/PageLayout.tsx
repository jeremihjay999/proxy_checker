import Link from 'next/link'
import { X } from 'lucide-react'

interface PageLayoutProps {
  children: React.ReactNode
  title: string
}

export default function PageLayout({ children, title }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-extrabold text-gray-900">{title}</h1>
              <Link href="/" className="text-gray-500 hover:text-gray-700 transition-colors">
                <X className="h-6 w-6" />
              </Link>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

