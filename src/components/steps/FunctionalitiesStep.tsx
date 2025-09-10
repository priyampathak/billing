import { QuotationData, Functionality } from '@/types/quotation'

interface FunctionalitiesStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
}

export default function FunctionalitiesStep({ data, onUpdate, onSectionComplete }: FunctionalitiesStepProps) {
  const functionalityOptions: Functionality[] = [
    // Basic Features
    { name: 'Contact Form', price: 500, selected: false },
    { name: 'Newsletter Signup', price: 300, selected: false },
    { name: 'Social Media Integration', price: 400, selected: false },
    { name: 'Google Maps Integration', price: 600, selected: false },
    { name: 'Image Gallery', price: 800, selected: false },
    { name: 'Video Integration', price: 700, selected: false },
    
    // E-commerce Features
    { name: 'Shopping Cart', price: 2000, selected: false },
    { name: 'Payment Gateway Integration', price: 1500, selected: false },
    { name: 'Product Catalog', price: 1200, selected: false },
    { name: 'Inventory Management', price: 2500, selected: false },
    { name: 'Order Management', price: 2000, selected: false },
    { name: 'Customer Reviews', price: 800, selected: false },
    { name: 'Wishlist Functionality', price: 1000, selected: false },
    
    // Advanced Features
    { name: 'User Registration/Login', price: 1500, selected: false },
    { name: 'User Dashboard', price: 2000, selected: false },
    { name: 'Search Functionality', price: 1200, selected: false },
    { name: 'Multi-language Support', price: 3000, selected: false },
    { name: 'Blog/News Section', price: 1500, selected: false },
    { name: 'Event Calendar', price: 1800, selected: false },
    { name: 'Booking System', price: 3500, selected: false },
    { name: 'Live Chat Integration', price: 800, selected: false },
    
    // SEO & Analytics
    { name: 'SEO Optimization', price: 1000, selected: false },
    { name: 'Google Analytics Setup', price: 300, selected: false },
    { name: 'Social Media Pixels', price: 400, selected: false },
    
    // Performance & Security
    { name: 'SSL Certificate Setup', price: 200, selected: false },
    { name: 'Website Backup System', price: 500, selected: false },
    { name: 'Performance Optimization', price: 1200, selected: false },
    { name: 'Security Hardening', price: 800, selected: false },
    
    // Custom Features
    { name: 'API Integration', price: 2500, selected: false },
    { name: 'Custom Database Design', price: 3000, selected: false },
    { name: 'Third-party Service Integration', price: 2000, selected: false },
    { name: 'Custom Animation/Effects', price: 2500, selected: false }
  ]

  const categories = {
    basic: {
      title: 'Basic Features',
      description: 'Essential website functionality',
      items: functionalityOptions.slice(0, 6)
    },
    ecommerce: {
      title: 'E-commerce Features',
      description: 'Online store and shopping functionality',
      items: functionalityOptions.slice(6, 13)
    },
    advanced: {
      title: 'Advanced Features',
      description: 'Complex interactive functionality',
      items: functionalityOptions.slice(13, 21)
    },
    seo: {
      title: 'SEO & Analytics',
      description: 'Search optimization and tracking',
      items: functionalityOptions.slice(21, 24)
    },
    security: {
      title: 'Performance & Security',
      description: 'Website optimization and protection',
      items: functionalityOptions.slice(24, 28)
    },
    custom: {
      title: 'Custom Features',
      description: 'Specialized and custom development',
      items: functionalityOptions.slice(28)
    }
  }

  const handleFunctionalityToggle = (functionality: Functionality) => {
    const currentFunctionalities = data.selectedFunctionalities || []
    const isSelected = currentFunctionalities.some(f => f.name === functionality.name)
    
    let updatedFunctionalities: Functionality[]
    
    if (isSelected) {
      // Remove functionality
      updatedFunctionalities = currentFunctionalities.filter(f => f.name !== functionality.name)
    } else {
      // Add functionality
      updatedFunctionalities = [...currentFunctionalities, { ...functionality, selected: true }]
    }
    
    onUpdate({
      selectedFunctionalities: updatedFunctionalities
    })
  }

  const isFunctionalitySelected = (functionality: Functionality): boolean => {
    return data.selectedFunctionalities?.some(f => f.name === functionality.name) || false
  }

  const getTotalFunctionalityPrice = (): number => {
    return data.selectedFunctionalities?.reduce((total, func) => total + func.price, 0) || 0
  }

  const getSelectedCount = (): number => {
    return data.selectedFunctionalities?.length || 0
  }

  const renderCategory = (categoryKey: string, category: any) => (
    <div key={categoryKey} className="mb-8">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
        <p className="text-sm text-gray-600">{category.description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {category.items.map((functionality: Functionality) => {
          const isSelected = isFunctionalitySelected(functionality)
          return (
            <div
              key={functionality.name}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                isSelected
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleFunctionalityToggle(functionality)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 mb-1">
                    {functionality.name}
                  </h4>
                  <p className="text-lg font-semibold text-blue-600">
                    ${functionality.price.toLocaleString()}
                  </p>
                </div>
                <div className="ml-2">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    isSelected
                      ? 'bg-blue-500 border-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {isSelected && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Step 6: Additional Functionalities
        </h2>
        <p className="text-gray-600">
          Select the features and functionalities you need for your website
        </p>
      </div>

      {/* Summary Bar */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-blue-900">
              Selected Features: {getSelectedCount()}
            </h3>
            <p className="text-sm text-blue-700">
              Total additional cost: ${getTotalFunctionalityPrice().toLocaleString()}
            </p>
          </div>
          {getSelectedCount() > 0 && (
            <button
              onClick={() => onUpdate({ selectedFunctionalities: [] })}
              className="px-4 py-2 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-md transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-8">
        {Object.entries(categories).map(([key, category]) => 
          renderCategory(key, category)
        )}
      </div>

      {/* Recommendations */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Recommendations
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p className="mb-2">Based on your selections, we recommend:</p>
              <ul className="list-disc list-inside space-y-1">
                {data.websiteType === 'E-commerce' && (
                  <li>Shopping Cart, Payment Gateway, and Product Catalog for online sales</li>
                )}
                {data.websiteType === 'Business' && (
                  <li>Contact Form, SEO Optimization, and Google Analytics for lead generation</li>
                )}
                {data.websiteType === 'Portfolio' && (
                  <li>Image Gallery, Social Media Integration, and Contact Form</li>
                )}
                {data.websiteType === 'Booking' && (
                  <li>Booking System, User Registration, and Payment Gateway</li>
                )}
                <li>SSL Certificate and Performance Optimization for all websites</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Done Button */}
      {getSelectedCount() > 0 && (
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