import { QuotationData } from '@/types/quotation'
import { cn } from '@/utils/cn'

interface WebsiteTypeStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
}

const websiteTypes = [
  {
    id: 'business',
    name: 'Business Website',
    description: 'Professional website for companies and organizations',
    icon: '🏢',
    basePrice: 3000,
    features: ['Company Information', 'Service Pages', 'Contact Forms', 'SEO Optimized'],
    recommended: true
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Website',
    description: 'Online store with shopping cart and payment processing',
    icon: '🛒',
    basePrice: 5000,
    features: ['Product Catalog', 'Shopping Cart', 'Payment Gateway', 'Order Management'],
    recommended: false
  },
  {
    id: 'portfolio',
    name: 'Portfolio Website',
    description: 'Showcase your work and creative projects',
    icon: '🎨',
    basePrice: 2000,
    features: ['Gallery Display', 'Project Showcase', 'About Section', 'Contact Form'],
    recommended: false
  },
  {
    id: 'booking',
    name: 'Booking Website',
    description: 'Appointment scheduling and reservation system',
    icon: '📅',
    basePrice: 4000,
    features: ['Calendar Integration', 'Online Booking', 'Payment Processing', 'Email Notifications'],
    recommended: false
  },
  {
    id: 'crm',
    name: 'CRM Website',
    description: 'Customer relationship management system',
    icon: '👥',
    basePrice: 6000,
    features: ['Customer Database', 'Lead Management', 'Analytics Dashboard', 'Integration Tools'],
    recommended: false
  },
  {
    id: 'blog',
    name: 'Blog Website',
    description: 'Content publishing platform with article management',
    icon: '📝',
    basePrice: 2500,
    features: ['Content Management', 'Comment System', 'Social Sharing', 'SEO Tools'],
    recommended: false
  },
  {
    id: 'nonprofit',
    name: 'Non-Profit Website',
    description: 'Website for charitable organizations and causes',
    icon: '❤️',
    basePrice: 2500,
    features: ['Donation System', 'Event Management', 'Volunteer Portal', 'Impact Stories'],
    recommended: false
  },
  {
    id: 'educational',
    name: 'Educational Website',
    description: 'Learning management system and course platform',
    icon: '🎓',
    basePrice: 4500,
    features: ['Course Management', 'Student Portal', 'Assessment Tools', 'Progress Tracking'],
    recommended: false
  }
]

export default function WebsiteTypeStep({ data, onUpdate, onSectionComplete }: WebsiteTypeStepProps) {
  const handleTypeSelect = (typeId: string) => {
    onUpdate({ websiteType: typeId as 'business' | 'ecommerce' | 'portfolio' | 'booking' | 'crm' | 'blog' | 'nonprofit' | 'educational' })
  }

  const selectedType = websiteTypes.find(type => type.id === data.websiteType)

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-secondary-900 mb-4">
          What type of website do you need?
        </h2>
        <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
          Choose the platform that best fits your requirements, budget, and long-term goals.
        </p>
      </div>

      {/* Dropdown Selection */}
      <div className="max-w-md mx-auto">
        <label className="block text-sm font-medium text-secondary-700 mb-2">
          Select Website Type
        </label>
        <select
          value={data.websiteType || ''}
          onChange={(e) => handleTypeSelect(e.target.value)}
          className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-secondary-900 shadow-sm"
        >
          <option value="" disabled>
            Choose a website type...
          </option>
          {websiteTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name} {type.recommended ? '(Recommended)' : ''}
            </option>
          ))}
        </select>
      </div>

      {/* Selected Type Details */}
      {selectedType && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl border-2 border-primary-500 shadow-xl p-8">
            {selectedType.recommended && (
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-lg">
                  Recommended
                </div>
              </div>
            )}
            
            <div className="text-center">
              
              <h3 className="text-2xl font-bold text-secondary-900 mb-3">
                {selectedType.name}
              </h3>
              <p className="text-secondary-600 mb-6 leading-relaxed">
                {selectedType.description}
              </p>
              
              {/* Features List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {selectedType.features.map((feature, index) => (
                  <div key={index} className="flex items-center text-sm text-secondary-600">
                    <svg className="w-4 h-4 text-primary-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </div>
                ))}
              </div>
              

            </div>
          </div>
        </div>
      )}
      
      {/* Comparison Note */}
      <div className="bg-secondary-50 rounded-xl p-6">
        <div className="text-center">
          <h4 className="text-lg font-semibold text-secondary-900 mb-2">Need help choosing?</h4>
          <p className="text-secondary-600 mb-4">
            Our team can help you select the best platform based on your specific needs, timeline, and budget.
          </p>
          <button className="text-primary-600 hover:text-primary-700 font-medium underline">
            Schedule a consultation
          </button>
        </div>
      </div>

      {/* Done Button */}
      {data.websiteType && (
        <div className="flex justify-end mt-6">
          <button
            onClick={onSectionComplete}
            className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Done
          </button>
        </div>
      )}
    </div>
  )
}