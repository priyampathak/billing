import { QuotationData } from '@/types/quotation'
import { cn } from '@/utils/cn'

interface CategoryStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
}

const categories = [
  {
    id: 'web_development',
    name: 'Web Development',
    description: 'Custom websites, web applications, and e-commerce solutions',
    icon: '🌐',
    available: true,
    features: ['Responsive Design', 'SEO Optimized', 'Fast Loading']
  },
  {
    id: 'app_development',
    name: 'App Development',
    description: 'Mobile applications for iOS and Android platforms',
    icon: '📱',
    available: true,
    features: ['Cross Platform', 'Native Performance', 'App Store Ready']
  },
  {
    id: 'marketing_services',
    name: 'Marketing Services',
    description: 'Digital marketing, SEO, and brand development',
    icon: '📈',
    available: false,
    features: ['SEO Strategy', 'Social Media', 'Analytics']
  }
]

export default function CategoryStep({ data, onUpdate }: CategoryStepProps) {
  const handleCategorySelect = (categoryId: string) => {
    onUpdate({ category: categoryId as 'web_development' | 'app_development' })
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-secondary-900 mb-4">
          What type of service do you need?
        </h2>
        <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
          Choose the category that best fits your project requirements. We'll customize the experience based on your selection.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => category.available && handleCategorySelect(category.id)}
            className={cn(
              "group relative p-8 rounded-2xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-105",
              data.category === category.id
                ? "border-primary-500 bg-primary-50 shadow-xl ring-4 ring-primary-100"
                : category.available
                ? "border-secondary-200 hover:border-primary-300 hover:shadow-lg bg-white"
                : "border-secondary-100 bg-secondary-50 cursor-not-allowed opacity-60"
            )}
          >
            {!category.available && (
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                Coming Soon
              </div>
            )}
            
            <div className="text-center">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-3">
                {category.name}
              </h3>
              <p className="text-secondary-600 mb-4 leading-relaxed">
                {category.description}
              </p>
              
              {/* Features List */}
              <div className="space-y-2">
                {category.features.map((feature, index) => (
                  <div key={index} className="flex items-center justify-center text-sm text-secondary-500">
                    <svg className="w-4 h-4 text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
            
            {data.category === category.id && (
              <div className="absolute -top-3 -left-3 bg-primary-500 text-white rounded-full p-2 shadow-lg">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
            
            {/* Hover Effect Overlay */}
            <div className={cn(
              "absolute inset-0 rounded-2xl transition-opacity duration-300",
              category.available ? "group-hover:bg-primary-500/5" : ""
            )} />
          </div>
        ))}
      </div>
      
      {/* Additional Info */}
      <div className="text-center">
        <p className="text-sm text-secondary-500">
          Don't see what you're looking for? <button className="text-primary-600 hover:text-primary-700 font-medium underline">Contact us</button> for custom solutions.
        </p>
      </div>
    </div>
  )
}