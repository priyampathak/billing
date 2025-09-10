import { QuotationData, TechStackOption } from '@/types/quotation'

interface TechStackStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
}

export default function TechStackStep({ data, onUpdate, onSectionComplete }: TechStackStepProps) {
  const customTechStack = {
    frontend: [
      { name: 'React.js', price: 1000, category: 'frontend' as const },
      { name: 'Next.js', price: 2000, category: 'frontend' as const },
      { name: 'Angular', price: 1000, category: 'frontend' as const },
      { name: 'Three.js', price: 2500, category: 'frontend' as const },
      { name: 'GSAP', price: 2500, category: 'frontend' as const }
    ],
    backend: [
      { name: 'Node.js', price: 1000, category: 'backend' as const },
      { name: 'PHP', price: 1000, category: 'backend' as const },
      { name: 'Python', price: 1000, category: 'backend' as const }
    ],
    database: [
      { name: 'MongoDB', price: 500, category: 'database' as const },
      { name: 'MySQL', price: 500, category: 'database' as const },
      { name: 'PostgreSQL', price: 500, category: 'database' as const }
    ]
  }

  const wordpressStack = {
    compatible: [
      { name: 'WordPress Core', price: 0, category: 'stack' as const },
      { name: 'WooCommerce', price: 500, category: 'stack' as const },
      { name: 'PHP', price: 500, category: 'stack' as const },
      { name: 'MySQL', price: 500, category: 'stack' as const },
      { name: 'Elementor', price: 0, category: 'stack' as const }
    ],
    plugins: [
      { name: 'Yoast SEO', price: 500, category: 'plugin' as const },
      { name: 'WPForms', price: 500, category: 'plugin' as const },
      { name: 'ACF', price: 500, category: 'plugin' as const },
      { name: 'WP Rocket', price: 500, category: 'plugin' as const }
    ]
  }

  const shopifyStack = {
    compatible: [
      { name: 'Shopify Liquid', price: 500, category: 'stack' as const },
      { name: 'Shopify APIs', price: 500, category: 'stack' as const },
      { name: 'Hydrogen + React', price: 500, category: 'stack' as const },
      { name: 'Polaris Framework', price: 500, category: 'stack' as const }
    ]
  }

  const handleTechStackSelection = (type: string, option: TechStackOption) => {
    const currentStack = data.selectedTechStack || { plugins: [], compatibleStack: [] }
    
    if (type === 'frontend' || type === 'backend' || type === 'database') {
      onUpdate({
        selectedTechStack: {
          ...currentStack,
          [type]: option
        }
      })
    } else if (type === 'plugin') {
      const currentPlugins = currentStack.plugins || []
      const isSelected = currentPlugins.some(p => p.name === option.name)
      
      const updatedPlugins = isSelected
        ? currentPlugins.filter(p => p.name !== option.name)
        : [...currentPlugins, option]
      
      onUpdate({
        selectedTechStack: {
          ...currentStack,
          plugins: updatedPlugins
        }
      })
    } else if (type === 'compatible') {
      const currentCompatible = currentStack.compatibleStack || []
      const isSelected = currentCompatible.some(s => s.name === option.name)
      
      const updatedCompatible = isSelected
        ? currentCompatible.filter(s => s.name !== option.name)
        : [...currentCompatible, option]
      
      onUpdate({
        selectedTechStack: {
          ...currentStack,
          compatibleStack: updatedCompatible
        }
      })
    }
  }

  const isSelected = (type: string, option: TechStackOption) => {
    const currentStack = data.selectedTechStack
    if (!currentStack) return false
    
    if (type === 'frontend' || type === 'backend' || type === 'database') {
      return currentStack[type]?.name === option.name
    } else if (type === 'plugin') {
      return currentStack.plugins?.some(p => p.name === option.name) || false
    } else if (type === 'compatible') {
      return currentStack.compatibleStack?.some(s => s.name === option.name) || false
    }
    return false
  }

  const renderCustomTechStack = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Frontend (Select one)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {customTechStack.frontend.map((option) => (
            <div
              key={option.name}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                isSelected('frontend', option)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTechStackSelection('frontend', option)}
            >
              <div className="text-center">
                <h4 className="font-medium text-gray-900">{option.name}</h4>
                <p className="text-sm text-gray-600">${option.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Backend (Select one)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {customTechStack.backend.map((option) => (
            <div
              key={option.name}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                isSelected('backend', option)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTechStackSelection('backend', option)}
            >
              <div className="text-center">
                <h4 className="font-medium text-gray-900">{option.name}</h4>
                <p className="text-sm text-gray-600">${option.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Database (Select one)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {customTechStack.database.map((option) => (
            <div
              key={option.name}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                isSelected('database', option)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTechStackSelection('database', option)}
            >
              <div className="text-center">
                <h4 className="font-medium text-gray-900">{option.name}</h4>
                <p className="text-sm text-gray-600">${option.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderWordPressStack = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Compatible Stack (Select multiple)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {wordpressStack.compatible.map((option) => (
            <div
              key={option.name}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                isSelected('compatible', option)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTechStackSelection('compatible', option)}
            >
              <div className="text-center">
                <h4 className="font-medium text-gray-900">{option.name}</h4>
                <p className="text-sm text-gray-600">
                  {option.price === 0 ? 'Free' : `$${option.price.toLocaleString()}`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Plugins (Select multiple)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {wordpressStack.plugins.map((option) => (
            <div
              key={option.name}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                isSelected('plugin', option)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTechStackSelection('plugin', option)}
            >
              <div className="text-center">
                <h4 className="font-medium text-gray-900">{option.name}</h4>
                <p className="text-sm text-gray-600">${option.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderShopifyStack = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Compatible Stack (Select one)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {shopifyStack.compatible.map((option) => (
            <div
              key={option.name}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                isSelected('compatible', option)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTechStackSelection('compatible', option)}
            >
              <div className="text-center">
                <h4 className="font-medium text-gray-900">{option.name}</h4>
                <p className="text-sm text-gray-600">${option.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const hasMinimumSelection = () => {
    const currentStack = data.selectedTechStack
    if (!currentStack) return false

    if (data.platform === 'custom') {
      // For custom platform, require at least frontend, backend, and database
      return !!(currentStack.frontend && currentStack.backend && currentStack.database)
    } else if (data.platform === 'wordpress') {
      // For WordPress, require at least one compatible stack or plugin
      return !!(currentStack.compatibleStack?.length || currentStack.plugins?.length)
    } else if (data.platform === 'shopify') {
      // For Shopify, require at least one compatible stack
      return !!(currentStack.compatibleStack?.length)
    }
    
    return false
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Step 4: Tech Stack Options
        </h2>
        <p className="text-gray-600">
          Choose the technologies for your {data.platform} project
        </p>
      </div>
      
      {data.platform === 'custom' && renderCustomTechStack()}
      {data.platform === 'wordpress' && renderWordPressStack()}
      {data.platform === 'shopify' && renderShopifyStack()}

      {/* Done Button */}
      {hasMinimumSelection() && (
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