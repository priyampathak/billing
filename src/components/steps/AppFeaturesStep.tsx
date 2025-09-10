import { QuotationData, Functionality } from '@/types/quotation'
import { cn } from '@/utils/cn'

interface AppFeaturesStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
}

export default function AppFeaturesStep({ data, onUpdate, onSectionComplete }: AppFeaturesStepProps) {
  const appFeatureOptions: Functionality[] = [
    // Basic App Features
    { name: 'User Authentication', price: 1500, selected: false },
    { name: 'Push Notifications', price: 800, selected: false },
    { name: 'In-App Messaging', price: 1200, selected: false },
    { name: 'Social Media Login', price: 600, selected: false },
    { name: 'Photo/Camera Integration', price: 900, selected: false },
    { name: 'GPS/Location Services', price: 1100, selected: false },
    
    // E-commerce App Features
    { name: 'Shopping Cart', price: 2000, selected: false },
    { name: 'Payment Gateway', price: 1800, selected: false },
    { name: 'Product Catalog', price: 1500, selected: false },
    { name: 'Order Tracking', price: 1600, selected: false },
    { name: 'Wishlist/Favorites', price: 800, selected: false },
    { name: 'Reviews & Ratings', price: 1000, selected: false },
    { name: 'Barcode Scanner', price: 1200, selected: false },
    
    // Advanced App Features
    { name: 'Offline Mode', price: 2500, selected: false },
    { name: 'Real-time Chat', price: 2200, selected: false },
    { name: 'Video Calling', price: 3000, selected: false },
    { name: 'File Upload/Download', price: 1400, selected: false },
    { name: 'Search & Filters', price: 1300, selected: false },
    { name: 'Multi-language Support', price: 2000, selected: false },
    { name: 'Dark Mode Theme', price: 600, selected: false },
    { name: 'Biometric Authentication', price: 1800, selected: false },
    
    // Analytics & Tracking
    { name: 'Analytics Dashboard', price: 1500, selected: false },
    { name: 'User Behavior Tracking', price: 1200, selected: false },
    { name: 'Crash Reporting', price: 800, selected: false },
    { name: 'A/B Testing', price: 2000, selected: false },
    
    // Integration Features
    { name: 'Third-party API Integration', price: 2500, selected: false },
    { name: 'Social Media Sharing', price: 700, selected: false },
    { name: 'Calendar Integration', price: 1100, selected: false },
    { name: 'Email Integration', price: 900, selected: false },
    
    // Performance & Security
    { name: 'Data Encryption', price: 1600, selected: false },
    { name: 'Performance Optimization', price: 1400, selected: false },
    { name: 'App Store Optimization', price: 1000, selected: false },
    { name: 'Beta Testing Setup', price: 800, selected: false }
  ]

  const categories = {
    basic: {
      title: 'Basic App Features',
      description: 'Essential mobile app functionality',
      items: appFeatureOptions.slice(0, 6)
    },
    ecommerce: {
      title: 'E-commerce Features',
      description: 'Shopping and transaction functionality',
      items: appFeatureOptions.slice(6, 13)
    },
    advanced: {
      title: 'Advanced Features',
      description: 'Complex interactive functionality',
      items: appFeatureOptions.slice(13, 21)
    },
    analytics: {
      title: 'Analytics & Tracking',
      description: 'User insights and app performance',
      items: appFeatureOptions.slice(21, 25)
    },
    integration: {
      title: 'Integration Features',
      description: 'Third-party services and APIs',
      items: appFeatureOptions.slice(25, 29)
    },
    security: {
      title: 'Performance & Security',
      description: 'App optimization and protection',
      items: appFeatureOptions.slice(29)
    }
  }

  const handleFeatureToggle = (feature: Functionality) => {
    const currentFeatures = data.selectedFunctionalities || []
    const isSelected = currentFeatures.some(f => f.name === feature.name)
    
    let updatedFeatures: Functionality[]
    
    if (isSelected) {
      // Remove feature
      updatedFeatures = currentFeatures.filter(f => f.name !== feature.name)
    } else {
      // Add feature
      updatedFeatures = [...currentFeatures, { ...feature, selected: true }]
    }
    
    onUpdate({
      selectedFunctionalities: updatedFeatures
    })
  }

  const isFeatureSelected = (feature: Functionality): boolean => {
    return data.selectedFunctionalities?.some(f => f.name === feature.name) || false
  }

  const getTotalFeaturePrice = (): number => {
    return data.selectedFunctionalities?.reduce((total, func) => total + func.price, 0) || 0
  }

  const getSelectedCount = (): number => {
    return data.selectedFunctionalities?.length || 0
  }

  const renderCategory = (key: string, category: any) => {
    return (
      <div key={key} className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {category.title}
          </h3>
          <p className="text-sm text-gray-600">
            {category.description}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {category.items.map((feature: Functionality, index: number) => {
            const isSelected = isFeatureSelected(feature)
            
            return (
              <div
                key={index}
                className={cn(
                  "p-4 border-2 rounded-lg cursor-pointer transition-all duration-200",
                  isSelected
                    ? "border-primary-500 bg-primary-50"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                )}
                onClick={() => handleFeatureToggle(feature)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">
                      {feature.name}
                    </h4>
                    <p className="text-sm font-semibold text-primary-600">
                      ${feature.price.toLocaleString()}
                    </p>
                  </div>
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                    isSelected
                      ? "border-primary-500 bg-primary-500"
                      : "border-gray-300"
                  )}>
                    {isSelected && (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const handleDone = () => {
    if (onSectionComplete) {
      onSectionComplete()
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          App Features
        </h2>
        <p className="text-gray-600">
          Select the features and functionalities you need for your mobile app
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
              Total additional cost: ${getTotalFeaturePrice().toLocaleString()}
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
        <h3 className="font-semibold text-yellow-900 mb-2">💡 Recommendations</h3>
        <div className="text-sm text-yellow-800 space-y-1">
          <p>• <strong>User Authentication</strong> is essential for most apps with user accounts</p>
          <p>• <strong>Push Notifications</strong> significantly improve user engagement</p>
          <p>• <strong>Analytics Dashboard</strong> helps track app performance and user behavior</p>
          <p>• <strong>Offline Mode</strong> enhances user experience in poor network conditions</p>
        </div>
      </div>

      {/* Popular Packages */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h3 className="font-semibold text-green-900 mb-3">🎯 Popular Feature Packages</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 border border-green-200">
            <h4 className="font-medium text-green-900 mb-2">Basic App Package</h4>
            <p className="text-sm text-green-700 mb-2">User Authentication + Push Notifications + Social Media Login</p>
            <p className="text-sm font-semibold text-green-800">Total: $2,900 (Save $200)</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-green-200">
            <h4 className="font-medium text-green-900 mb-2">E-commerce Package</h4>
            <p className="text-sm text-green-700 mb-2">Shopping Cart + Payment Gateway + Product Catalog + Order Tracking</p>
            <p className="text-sm font-semibold text-green-800">Total: $6,900 (Save $500)</p>
          </div>
        </div>
      </div>

      {/* Done Button */}
      <div className="flex justify-center pt-6">
        <button
          onClick={handleDone}
          className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  )
}