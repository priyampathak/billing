'use client'

import { useState, useEffect, useRef } from 'react'
import { QuotationData, QuotationSummary } from '@/types/quotation'
import { cn } from '@/utils/cn'
import CategoryStep from './steps/CategoryStep'
import PlatformStep from './steps/PlatformStep'
import WebsiteTypeStep from './steps/WebsiteTypeStep'
import TechStackStep from './steps/TechStackStep'
import WebsiteSizeStep from './steps/WebsiteSizeStep'
import FunctionalitiesStep from './steps/FunctionalitiesStep'
import MaintenanceStep from './steps/MaintenanceStep'
import DevelopmentTypeStep from './steps/DevelopmentTypeStep'
import AppTechStackStep from './steps/AppTechStackStep'
import AppScreenStep from './steps/AppScreenStep'
import AppFeaturesStep from './steps/AppFeaturesStep'
import PricingSummary from './PricingSummary'

const CATEGORIES = [
  {
    id: 'web_development',
    title: 'Web Development',
    sections: [
      { id: 'platform', title: 'Platform Selection', component: 'PlatformStep' },
      { id: 'websiteType', title: 'Website Type', component: 'WebsiteTypeStep' },
      { id: 'techStack', title: 'Technology Stack', component: 'TechStackStep' },
      { id: 'websiteSize', title: 'Website Size', component: 'WebsiteSizeStep' },
      { id: 'functionalities', title: 'Features & Functionalities', component: 'FunctionalitiesStep' }
    ]
  },
  {
    id: 'app_development',
    title: 'App Development',
    sections: [
      { id: 'developmentType', title: 'Development Type', component: 'DevelopmentTypeStep' },
      { id: 'appTechStack', title: 'Technology Stack', component: 'AppTechStackStep' },
      { id: 'appScreens', title: 'Screen Quantity', component: 'AppScreenStep' },
      { id: 'appFeatures', title: 'App Features', component: 'AppFeaturesStep' }
    ]
  },
  {
    id: 'marketing',
    title: 'Marketing',
    sections: [
      { id: 'seoPackage', title: 'SEO Package', component: 'SEOPackageStep' },
      { id: 'socialMedia', title: 'Social Media Marketing', component: 'SocialMediaStep' },
      { id: 'contentMarketing', title: 'Content Marketing', component: 'ContentMarketingStep' }
    ]
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Support',
    sections: [
      { id: 'maintenance', title: 'Maintenance Package', component: 'MaintenanceStep' }
    ]
  }
]

// Flatten sections for backward compatibility
const SECTIONS = CATEGORIES.flatMap(category => 
  category.sections.map(section => ({
    ...section,
    category: category.title,
    categoryId: category.id
  }))
)

export default function QuotationBuilder() {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0].id)
  const [activeSection, setActiveSection] = useState<string>(SECTIONS[0].id)
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set())
  const [completedCategories, setCompletedCategories] = useState<Set<string>>(new Set())
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(CATEGORIES.map(c => c.id)))
  const [quotationData, setQuotationData] = useState<Partial<QuotationData>>({
    category: 'web_development',
    platform: '',
    websiteType: '',
    selectedTechStack: {
      plugins: [],
      compatibleStack: []
    },
    numberOfPages: 0,
    pricePerPage: 300,
    selectedFunctionalities: [],
    subtotal: 0,
    discount: 0,
    customDiscount: 0,
    total: 0
  })
  const [pricingSummary, setPricingSummary] = useState<QuotationSummary | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  // Debounced pricing calculation to avoid too many API calls
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      calculatePricing()
    }, 500) // 500ms debounce
    
    return () => clearTimeout(timeoutId)
  }, [quotationData])

  const calculatePricing = async () => {
    setIsCalculating(true)
    try {
      const response = await fetch('/api/calculate-pricing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(quotationData),
      })
      
      if (response.ok) {
        const result = await response.json()
        setPricingSummary(result.data)
        
        // Update quotation data with calculated totals
        setQuotationData(prev => ({
          ...prev,
          subtotal: result.data.subtotal,
          discount: result.data.discount,
          total: result.data.total
        }))
      }
    } catch (error) {
      console.error('Error calculating pricing:', error)
    } finally {
      setIsCalculating(false)
    }
  }

  const updateQuotationData = (updates: Partial<QuotationData>) => {
    setQuotationData(prev => ({ ...prev, ...updates }))
  }

  const handleSaveQuotation = async () => {
    try {
      const response = await fetch('/api/quotations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...quotationData,
          createdAt: new Date(),
          updatedAt: new Date()
        }),
      })
      
      if (response.ok) {
        const result = await response.json()
        alert('Quotation saved successfully!')
        console.log('Saved quotation:', result.data)
      } else {
        alert('Failed to save quotation')
      }
    } catch (error) {
      console.error('Error saving quotation:', error)
      alert('Error saving quotation')
    }
  }

  const handleExportPDF = () => {
    try {
      const { downloadQuotationPDF } = require('@/utils/pdfGenerator')
      
      const pdfData = {
        quotationData,
        summary: pricingSummary,
        quotationNumber: `QUO-${Date.now()}`,
        companyInfo: {
          name: 'Your Web Development Company',
          address: '123 Business Street, City, State 12345',
          phone: '+1 (555) 123-4567',
          email: 'info@yourcompany.com',
          website: 'www.yourcompany.com'
        }
      }
      
      downloadQuotationPDF(pdfData, `quotation-${Date.now()}.pdf`)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error generating PDF. Please try again.')
    }
  }

  const scrollToSection = (sectionId: string) => {
    const element = sectionRefs.current[sectionId]
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
      setActiveSection(sectionId)
    }
  }

  const isSectionComplete = (sectionId: string) => {
    switch (sectionId) {
      case 'platform':
        return quotationData.platform !== ''
      case 'websiteType':
        return quotationData.websiteType !== ''
      case 'techStack':
        // Check if at least one tech stack option is selected based on platform
        if (quotationData.platform === 'custom') {
          return !!(quotationData.selectedTechStack?.frontend || 
                   quotationData.selectedTechStack?.backend || 
                   quotationData.selectedTechStack?.database)
        } else if (quotationData.platform === 'wordpress') {
          return !!(quotationData.selectedTechStack?.compatibleStack?.length || 
                   quotationData.selectedTechStack?.plugins?.length)
        } else if (quotationData.platform === 'shopify') {
          return !!(quotationData.selectedTechStack?.compatibleStack?.length || 
                   quotationData.selectedTechStack?.plugins?.length)
        }
        return false
      case 'websiteSize':
        return quotationData.numberOfPages && quotationData.numberOfPages > 0
      case 'functionalities':
        return true // Optional
      case 'maintenance':
        return true // Optional
      // App Development validations
      case 'developmentType':
        return quotationData.developmentType !== '' && quotationData.developmentType !== undefined
      case 'appTechStack':
        return !!(quotationData.appTechStack?.selected)
      case 'appScreens':
        return quotationData.numberOfScreens && quotationData.numberOfScreens > 0
      case 'appFeatures':
        return true // Optional
      default:
        return false
    }
  }

  const isCategoryComplete = (categoryId: string) => {
    const category = CATEGORIES.find(c => c.id === categoryId)
    if (!category) return false
    return category.sections.every(section => completedSections.has(section.id))
  }

  const canAccessCategory = (categoryId: string) => {
    // Allow unrestricted access to all categories
    return true
  }

  const canAccessSection = (sectionId: string) => {
    const section = SECTIONS.find(s => s.id === sectionId)
    if (!section) return false
    
    // Allow unrestricted access to all sections
    return true
  }

  const toggleCategoryExpansion = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev)
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId)
      } else {
        newSet.add(categoryId)
      }
      return newSet
    })
  }

  // Update completed sections and categories when data changes
  useEffect(() => {
    const newCompleted = new Set<string>()
    SECTIONS.forEach((section) => {
      if (isSectionComplete(section.id)) {
        newCompleted.add(section.id)
      }
    })
    setCompletedSections(newCompleted)

    // Update completed categories
    const newCompletedCategories = new Set<string>()
    CATEGORIES.forEach((category) => {
      if (isCategoryComplete(category.id)) {
        newCompletedCategories.add(category.id)
      }
    })
    setCompletedCategories(newCompletedCategories)
  }, [quotationData])

  const renderSection = (sectionId: string) => {
    const isAccessible = canAccessSection(sectionId)
    const isComplete = completedSections.has(sectionId)
    
    // Disable Tech Stack section when WordPress or Shopify is selected
    const isTechStackDisabled = sectionId === 'techStack' && 
      (quotationData.platform === 'wordpress' || quotationData.platform === 'shopify')
    
    const sectionProps = {
      data: quotationData,
      onUpdate: updateQuotationData,
      disabled: !isAccessible || isTechStackDisabled,
      onSectionComplete: () => {
        // Collapse the current section by clearing activeSection
        setActiveSection('')
      }
    }

    switch (sectionId) {
      case 'category':
        return <CategoryStep {...sectionProps} />
      case 'platform':
        return <PlatformStep {...sectionProps} />
      case 'websiteType':
        return <WebsiteTypeStep {...sectionProps} />
      case 'techStack':
        return <TechStackStep {...sectionProps} />
      case 'websiteSize':
        return <WebsiteSizeStep {...sectionProps} />
      case 'functionalities':
        return <FunctionalitiesStep {...sectionProps} />
      case 'maintenance':
        return <MaintenanceStep {...sectionProps} />
      // App Development components
      case 'developmentType':
        return <DevelopmentTypeStep {...sectionProps} />
      case 'appTechStack':
        return <AppTechStackStep {...sectionProps} />
      case 'appScreens':
        return <AppScreenStep {...sectionProps} />
      case 'appFeatures':
        return <AppFeaturesStep {...sectionProps} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">
              Get Your Website Quote
            </h1>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Configure your perfect website with our vertical quotation builder. 
              Complete each section to unlock the next and get instant pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[2.3fr_1.3fr] gap-4 md:gap-6 lg:gap-8">
            {/* Main Content - Category-based Sections */}
            <div className="lg:col-span-1">
              {/* Category Navigation */}
              <div className="space-y-6">
                {CATEGORIES.slice(0, 3).map((category, categoryIndex) => {
                  const isAccessible = canAccessCategory(category.id)
                  const isComplete = completedCategories.has(category.id)
                  const isExpanded = expandedCategories.has(category.id)
                  const completedCount = category.sections.filter(section => completedSections.has(section.id)).length
                  
                  return (
                    <div key={category.id} className="bg-white rounded-2xl shadow-xl border border-secondary-100">
                      {/* Category Header */}
                      <div 
                        className={cn(
                          "p-6 cursor-pointer transition-all duration-200",
                          isAccessible && "hover:bg-secondary-50",
                          !isAccessible && "opacity-50 cursor-not-allowed"
                        )}
                        onClick={() => isAccessible && toggleCategoryExpansion(category.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className={cn(
                              "w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-200",
                              isComplete && "bg-green-500 text-white",
                              !isComplete && isAccessible && "bg-primary-600 text-white",
                              !isAccessible && "bg-secondary-200 text-secondary-500"
                            )}>
                              {isComplete ? (
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              ) : (
                                categoryIndex + 1
                              )}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-secondary-900">{category.title}</h3>
                              <p className="text-sm text-secondary-600">
                                {completedCount} of {category.sections.length} sections completed
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            {isComplete && (
                              <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                                Complete
                              </span>
                            )}
                            {isAccessible && (
                              <svg 
                                className={cn(
                                  "w-5 h-5 text-secondary-400 transition-transform duration-200",
                                  isExpanded && "rotate-180"
                                )}
                                fill="currentColor" 
                                viewBox="0 0 20 20"
                              >
                                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Category Sections */}
                      {isExpanded && isAccessible && (
                        <div className="border-t border-secondary-100 p-6 space-y-4">
                          {category.sections.map((section, sectionIndex) => {
                            const sectionAccessible = canAccessSection(section.id)
                            const sectionComplete = completedSections.has(section.id)
                            const sectionActive = activeSection === section.id
                            const isTechStackDisabled = section.id === 'techStack' && 
                              (quotationData.platform === 'wordpress' || quotationData.platform === 'shopify')
                            const effectivelyAccessible = sectionAccessible && !isTechStackDisabled
                            
                            return (
                              <div
                                key={section.id}
                                ref={(el) => { sectionRefs.current[section.id] = el }}
                                className={cn(
                                  "border rounded-xl transition-all duration-200",
                                  sectionComplete && "border-green-200 bg-green-50/50",
                                  sectionActive && !sectionComplete && "border-primary-300 bg-primary-50/50",
                                  !effectivelyAccessible && "opacity-50",
                                  isTechStackDisabled && "bg-gray-50 border-gray-200",
                                  effectivelyAccessible && !sectionActive && !sectionComplete && "border-secondary-200 hover:border-secondary-300"
                                )}
                              >
                                {/* Section Header */}
                                <div 
                                  className={cn(
                                    "p-4",
                                    effectivelyAccessible ? "cursor-pointer hover:bg-secondary-50" : "cursor-not-allowed"
                                  )}
                                  onClick={() => effectivelyAccessible && setActiveSection(section.id)}
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                      <div className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold",
                                        sectionComplete && "bg-green-500 text-white",
                                        sectionActive && !sectionComplete && "bg-primary-600 text-white",
                                        !sectionActive && !sectionComplete && effectivelyAccessible && "bg-secondary-200 text-secondary-600",
                                        !effectivelyAccessible && "bg-secondary-100 text-secondary-400",
                                        isTechStackDisabled && "bg-gray-200 text-gray-500"
                                      )}>
                                        {sectionComplete ? (
                                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                          </svg>
                                        ) : (
                                          sectionIndex + 1
                                        )}
                                      </div>
                                      <div>
                                        <h4 className="font-semibold text-secondary-900">{section.title}</h4>
                                        <p className="text-sm text-secondary-600">
                                          {sectionComplete ? 'Completed' : 
                                           isTechStackDisabled ? 'Not required for WordPress/Shopify' :
                                           'Click to configure'}
                                        </p>
                                      </div>
                                    </div>
                                    {sectionComplete && (
                                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                        ✓
                                      </span>
                                    )}
                                  </div>
                                </div>
                                
                                {/* Section Content */}
                                {sectionActive && effectivelyAccessible && (
                                  <div className="border-t border-secondary-100 p-6">
                                    {renderSection(section.id)}
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right Sidebar - Pricing Summary */}
            <div className="lg:col-span-1 order-first lg:order-last">
              <div className="sticky top-4 md:top-8 space-y-4 md:space-y-6">
                
                {/* Complete Pricing Summary */}
                {pricingSummary && (
                  <div className="bg-white rounded-2xl shadow-xl border border-secondary-100 overflow-hidden max-h-[calc(130vh-10.4rem)]">
                    <div className="bg-gradient-to-r from-secondary-800 to-secondary-900 px-4 md:px-6 py-3 md:py-4">
                      <h3 className="text-base md:text-lg font-semibold text-white flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></span>
                        Live Estimate
                      </h3>
                    </div>
                    
                    <div className="overflow-y-auto max-h-[26rem] md:max-h-[31.2rem]">
                      <PricingSummary
                        data={quotationData}
                        summary={pricingSummary}
                        onExportPDF={handleExportPDF}
                        onSaveQuotation={handleSaveQuotation}
                        compact={true}
                      />
                    </div>
                  </div>
                )}
                
                {/* Help Section */}
                <div className="bg-primary-50 rounded-2xl border border-primary-200 p-4 md:p-6">
                  <h4 className="font-semibold text-primary-900 mb-2 md:mb-3">Need Help?</h4>
                  <p className="text-sm text-primary-700 mb-3 md:mb-4">
                    Our team is here to help you build the perfect website. Get in touch for personalized assistance.
                  </p>
                  <button className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                    Contact Support
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}