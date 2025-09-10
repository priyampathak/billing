import { QuotationData, TechStackOption } from '@/types/quotation'

interface AppTechStackStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
  disabled?: boolean
}

export default function AppTechStackStep({ data, onUpdate, onSectionComplete, disabled }: AppTechStackStepProps) {
  const hybridTechnologies: TechStackOption[] = [
    {
      name: 'React Native',
      price: 3000,
      category: 'stack'
    },
    {
      name: 'Flutter',
      price: 2000,
      category: 'stack'
    }
  ]

  const nativeTechnologies: TechStackOption[] = [
    {
      name: 'Kotlin (Android)',
      price: 3500,
      category: 'stack'
    },
    {
      name: 'Swift (iOS)',
      price: 3500,
      category: 'stack'
    }
  ]

  const getAvailableTechnologies = () => {
    if (data.developmentType === 'hybrid') {
      return hybridTechnologies
    } else if (data.developmentType === 'native') {
      return nativeTechnologies
    }
    return []
  }

  const handleTechSelection = (tech: TechStackOption) => {
    onUpdate({
      appTechStack: {
        selected: tech
      }
    })
  }

  const hasMinimumSelection = () => {
    return !!(data.appTechStack?.selected)
  }

  const availableTechnologies = getAvailableTechnologies()

  if (disabled) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-500 mb-2">Technology Stack Selection</h3>
        <p className="text-gray-400">Please select a development type first to view available technologies.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Step 2: Tech Stack Options
        </h2>
        <p className="text-gray-600">
          Choose the technologies for your {data.developmentType} app development
        </p>
      </div>

      {availableTechnologies.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            {data.developmentType === 'hybrid' ? 'Hybrid Technologies' : 'Native Technologies'} (Select one)
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableTechnologies.map((tech) => {
              const isSelected = data.appTechStack?.selected?.name === tech.name
              
              return (
                <div
                  key={tech.name}
                  className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50 shadow-sm'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleTechSelection(tech)}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3">
                      <div className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">{tech.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        {tech.name.includes('React Native') && 'Cross-platform framework by Facebook'}
                        {tech.name.includes('Flutter') && 'Google\'s UI toolkit for cross-platform'}
                        {tech.name.includes('Kotlin') && 'Modern language for Android development'}
                        {tech.name.includes('Swift') && 'Apple\'s language for iOS development'}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-primary-600">
                        ${tech.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {hasMinimumSelection() && (
        <div className="flex justify-center pt-6">
          <button
            onClick={onSectionComplete}
            className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            Done
          </button>
        </div>
      )}
    </div>
  )
}