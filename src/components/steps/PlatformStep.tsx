import { QuotationData } from '@/types/quotation'

interface PlatformStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
}

export default function PlatformStep({ data, onUpdate, onSectionComplete }: PlatformStepProps) {
  const platforms = [
    {
      id: 'custom',
      name: 'Custom Development',
      description: 'Built from scratch with modern technologies',
      icon: (
        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      features: ['Full customization', 'Modern tech stack', 'Scalable architecture']
    },
    {
      id: 'wordpress',
      name: 'WordPress Development',
      description: 'Content management system with extensive plugins',
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      features: ['Easy content management', 'Extensive plugin ecosystem', 'SEO friendly']
    },
    {
      id: 'shopify',
      name: 'Shopify Development',
      description: 'E-commerce platform with built-in payment processing',
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
      features: ['Built-in e-commerce', 'Payment processing', 'Inventory management']
    }
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Step 2: Select Platform
        </h2>
        <p className="text-gray-600">
          Choose the development platform that best fits your needs
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {platforms.map((platform) => (
          <div
            key={platform.id}
            className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
              data.platform === platform.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onUpdate({ platform: platform.id as any })}
          >
            <div className="text-center mb-4">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                {platform.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {platform.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {platform.description}
              </p>
            </div>
            
            <ul className="space-y-2">
              {platform.features.map((feature, index) => (
                <li key={index} className="flex items-center text-sm text-gray-600">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Done Button */}
      {data.platform && (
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