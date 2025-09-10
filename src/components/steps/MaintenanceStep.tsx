import { QuotationData, MaintenancePackage } from '@/types/quotation'
import { cn } from '@/utils/cn'
import { useState } from 'react'

interface MaintenanceStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
}

export default function MaintenanceStep({ data, onUpdate, onSectionComplete }: MaintenanceStepProps) {
  const [showCustomDiscount, setShowCustomDiscount] = useState(false)
  const [customDiscountAmount, setCustomDiscountAmount] = useState(0)
  const [customDiscountType, setCustomDiscountType] = useState<'percentage' | 'fixed'>('percentage')
  const customMaintenancePackages = [
    {
      name: 'Basic Maintenance',
      type: 'custom' as const,
      price: 200,
      discount: 0,
      duration: 'Monthly',
      features: [
        'Security updates',
        'Plugin/dependency updates',
        'Basic performance monitoring',
        'Monthly backup',
        'Email support'
      ],
      recommended: false
    },
    {
      name: 'Standard Maintenance',
      type: 'custom' as const,
      price: 400,
      discount: 5,
      duration: 'Monthly',
      features: [
        'All Basic features',
        'Content updates (up to 5 hours)',
        'Performance optimization',
        'Weekly backups',
        'Priority email support',
        'Monthly analytics report'
      ],
      recommended: true
    },
    {
      name: 'Premium Maintenance',
      type: 'custom' as const,
      price: 800,
      discount: 10,
      duration: 'Monthly',
      features: [
        'All Standard features',
        'Unlimited content updates',
        'Advanced security monitoring',
        'Daily backups',
        'Phone & email support',
        'SEO monitoring',
        'A/B testing support',
        'Custom feature development (2 hours/month)'
      ],
      recommended: false
    }
  ]

  const wordpressShopifyPackages = [
    {
      name: 'WordPress Basic',
      type: 'wordpress_shopify' as const,
      price: 150,
      discount: 0,
      duration: 'Monthly',
      features: [
        'WordPress core updates',
        'Plugin updates',
        'Theme updates',
        'Security scanning',
        'Monthly backup',
        'Uptime monitoring'
      ],
      recommended: false
    },
    {
      name: 'WordPress Pro',
      type: 'wordpress_shopify' as const,
      price: 300,
      discount: 5,
      duration: 'Monthly',
      features: [
        'All Basic features',
        'Content updates (3 hours)',
        'Performance optimization',
        'SEO monitoring',
        'Weekly backups',
        'Priority support'
      ],
      recommended: true
    },
    {
      name: 'Shopify Basic',
      type: 'wordpress_shopify' as const,
      price: 200,
      discount: 0,
      duration: 'Monthly',
      features: [
        'App updates',
        'Theme updates',
        'Product catalog maintenance',
        'Order management support',
        'Monthly backup',
        'Performance monitoring'
      ],
      recommended: false
    },
    {
      name: 'Shopify Pro',
      type: 'wordpress_shopify' as const,
      price: 450,
      discount: 8,
      duration: 'Monthly',
      features: [
        'All Basic features',
        'Product updates (unlimited)',
        'Marketing automation setup',
        'Analytics & reporting',
        'Inventory management',
        'Priority support'
      ],
      recommended: true
    }
  ]

  const getAvailablePackages = () => {
    if (data.platform === 'custom') {
      return customMaintenancePackages
    } else if (data.platform === 'wordpress' || data.platform === 'shopify') {
      return wordpressShopifyPackages.filter(pkg => 
        pkg.name.toLowerCase().includes(data.platform || '')
      )
    }
    return []
  }

  const handleMaintenanceSelection = (packageData: any) => {
    const maintenancePackage: MaintenancePackage = {
      type: packageData.type,
      price: packageData.price,
      discount: packageData.discount
    }
    
    onUpdate({
      maintenancePackage
    })
  }

  const isPackageSelected = (packageData: any): boolean => {
    return data.maintenancePackage?.price === packageData.price && 
           data.maintenancePackage?.type === packageData.type
  }

  const availablePackages = getAvailablePackages()

  const handleCustomDiscountApply = () => {
    // For now, we'll store just the discount amount as a number
    // In a real application, you might want to extend the QuotationData type
    // to include more detailed discount information
    onUpdate({
      customDiscount: customDiscountAmount
    })
    
    setShowCustomDiscount(false)
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-secondary-900 mb-4">
          Choose Your Maintenance Package
        </h2>
        <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
          Keep your website secure, fast, and up-to-date with our professional maintenance services. 
          Select a package that fits your needs and budget.
        </p>
      </div>

      {/* No Maintenance Option */}
      <div className="mb-8">
        <div
          className={cn(
            "group relative p-8 rounded-2xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-105",
            !data.maintenancePackage
              ? "border-secondary-400 bg-secondary-100 shadow-lg ring-4 ring-secondary-200"
              : "border-secondary-200 hover:border-secondary-300 hover:shadow-lg bg-white"
          )}
          onClick={() => onUpdate({ maintenancePackage: undefined })}
        >
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-secondary-200 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-secondary-900 mb-3">
              No Maintenance Package
            </h3>
            <p className="text-secondary-600 mb-6 leading-relaxed">
              Handle website maintenance yourself and save on monthly costs
            </p>
            <div className="bg-secondary-50 rounded-xl p-4 mb-4">
              <div className="text-3xl font-bold text-secondary-700">
                $0<span className="text-lg font-medium">/month</span>
              </div>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800 font-medium">
                ⚠️ You'll be responsible for updates, security, and backups
              </p>
            </div>
          </div>
          
          {!data.maintenancePackage && (
            <div className="absolute -top-3 -left-3 bg-secondary-500 text-white rounded-full p-2 shadow-lg">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Available Packages */}
      <div>
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-secondary-900 mb-2">
            Professional Maintenance Packages
          </h3>
          <p className="text-secondary-600">
            Choose from our carefully crafted maintenance plans
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {availablePackages.map((pkg, index) => {
            const isSelected = isPackageSelected(pkg)
            const discountedPrice = pkg.price * (1 - pkg.discount / 100)
            
            return (
              <div
                key={index}
                className={cn(
                  "group relative p-8 rounded-2xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-105",
                  isSelected
                    ? "border-primary-500 bg-primary-50 shadow-xl ring-4 ring-primary-200"
                    : "border-secondary-200 hover:border-primary-300 hover:shadow-xl bg-white"
                )}
                onClick={() => handleMaintenanceSelection(pkg)}
              >
                {pkg.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                      ⭐ RECOMMENDED
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  
                  <h3 className="text-xl font-bold text-secondary-900 mb-3">
                    {pkg.name}
                  </h3>
                  
                  <div className="bg-secondary-50 rounded-xl p-4 mb-4">
                    {pkg.discount > 0 ? (
                      <div>
                        <span className="text-lg text-secondary-500 line-through">
                          ${pkg.price}
                        </span>
                        <div className="text-3xl font-bold text-secondary-900">
                          ${Math.round(discountedPrice)}<span className="text-lg font-medium text-secondary-600">/month</span>
                        </div>
                        <p className="text-sm text-green-600 font-medium">
                          Save {pkg.discount}% • {pkg.duration}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <div className="text-3xl font-bold text-secondary-900">
                          ${pkg.price}<span className="text-lg font-medium text-secondary-600">/month</span>
                        </div>
                        <div className="text-sm text-secondary-600 mt-1">
                          {pkg.duration}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {pkg.discount > 0 && (
                    <div className="bg-green-100 border border-green-200 rounded-lg p-3 mb-4">
                      <div className="text-sm font-bold text-green-800">
                        💰 {pkg.discount}% discount on project cost
                      </div>
                      <div className="text-xs text-green-600 mt-1">
                        Save money on your initial development
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  <h5 className="font-semibold text-secondary-900 text-sm uppercase tracking-wide">
                    What's Included:
                  </h5>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <svg className="w-4 h-4 text-primary-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-secondary-700 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {isSelected && (
                  <div className="absolute -top-3 -right-3 bg-primary-500 text-white rounded-full p-2 shadow-lg">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Custom Discount Management */}
      <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8 border border-primary-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-secondary-900 mb-2">
              💼 Special Discount Management
            </h3>
            <p className="text-secondary-600">
              Apply custom discounts for special clients or promotional offers
            </p>
          </div>
          <button
            onClick={() => setShowCustomDiscount(!showCustomDiscount)}
            className={cn(
              "px-6 py-3 rounded-xl font-semibold transition-all duration-300",
              showCustomDiscount
                ? "bg-secondary-500 text-white hover:bg-secondary-600"
                : "bg-white text-secondary-700 border-2 border-secondary-300 hover:border-secondary-400 hover:bg-secondary-50"
            )}
          >
            {showCustomDiscount ? 'Cancel' : 'Add Custom Discount'}
          </button>
        </div>
        
        {showCustomDiscount && (
          <div className="bg-white rounded-xl p-6 border border-secondary-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-secondary-900 mb-2">
                  Discount Type
                </label>
                <select
                  value={customDiscountType}
                  onChange={(e) => setCustomDiscountType(e.target.value as 'percentage' | 'fixed')}
                  className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount ($)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-secondary-900 mb-2">
                  Discount Amount
                </label>
                <input
                  type="number"
                  value={customDiscountAmount}
                  onChange={(e) => setCustomDiscountAmount(Number(e.target.value))}
                  placeholder={customDiscountType === 'percentage' ? 'Enter %' : 'Enter $'}
                  className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  min="0"
                  max={customDiscountType === 'percentage' ? 100 : undefined}
                />
              </div>
              
              <div className="flex items-end">
                <button
                  onClick={handleCustomDiscountApply}
                  disabled={customDiscountAmount <= 0}
                  className={cn(
                    "w-full px-6 py-3 rounded-lg font-semibold transition-all duration-300",
                    customDiscountAmount > 0
                      ? "bg-primary-500 text-white hover:bg-primary-600 shadow-lg hover:shadow-xl"
                      : "bg-secondary-200 text-secondary-500 cursor-not-allowed"
                  )}
                >
                  Apply Discount
                </button>
              </div>
            </div>
            
            {customDiscountAmount > 0 && (
              <div className="mt-4 p-4 bg-primary-50 border border-primary-200 rounded-lg">
                <p className="text-sm text-primary-800">
                  <strong>Preview:</strong> {customDiscountType === 'percentage' ? `${customDiscountAmount}% discount` : `$${customDiscountAmount} discount`} will be applied to the total project cost.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Information Box */}
      <div className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 border-2 border-primary-200 rounded-2xl p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-secondary-900 mb-3">
            🚀 Why Choose Professional Maintenance?
          </h3>
          <p className="text-secondary-600 mb-6">
            Protect your investment and ensure your website performs at its best
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start p-4 bg-white rounded-xl border border-primary-200">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-secondary-900 mb-1">Security & Updates</h4>
                <p className="text-sm text-secondary-600">Regular security patches and software updates</p>
              </div>
            </div>
            
            <div className="flex items-start p-4 bg-white rounded-xl border border-primary-200">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-secondary-900 mb-1">Performance Optimization</h4>
                <p className="text-sm text-secondary-600">Speed optimization and performance monitoring</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start p-4 bg-white rounded-xl border border-primary-200">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-2 0c0 .993-.241 1.929-.668 2.754l-1.524-1.525a3.997 3.997 0 00.078-2.183l1.562-1.562C17.756 8.249 18 9.1 18 10z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-secondary-900 mb-1">Priority Support</h4>
                <p className="text-sm text-secondary-600">Fast response times and dedicated assistance</p>
              </div>
            </div>
            
            <div className="flex items-start p-4 bg-white rounded-xl border border-primary-200">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-secondary-900 mb-1">Cost Savings</h4>
                <p className="text-sm text-secondary-600">Bundled services at discounted rates</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Package Summary */}
      {data.maintenancePackage && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8">
          <div className="flex items-start">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-green-900 mb-3">
                ✅ Maintenance Package Selected
              </h3>
              <div className="bg-white rounded-xl p-6 border border-green-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm font-semibold text-green-800 uppercase tracking-wide mb-2">
                      Monthly Investment
                    </div>
                    <div className="text-3xl font-bold text-green-900">
                      ${data.maintenancePackage.price}
                      <span className="text-lg font-medium text-green-700">/month</span>
                    </div>
                    {data.maintenancePackage.discount > 0 && (
                      <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        🎉 {data.maintenancePackage.discount}% project discount included
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-800 uppercase tracking-wide mb-2">
                      Annual Investment
                    </div>
                    <div className="text-3xl font-bold text-green-900">
                      ${(data.maintenancePackage.price * 12).toLocaleString()}
                      <span className="text-lg font-medium text-green-700">/year</span>
                    </div>
                    <div className="mt-2 text-sm text-green-700">
                      Professional maintenance & support included
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Done Button */}
      {data.maintenancePackage && (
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