import { QuotationData } from '@/types/quotation'

interface DevelopmentTypeStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
}

export default function DevelopmentTypeStep({ data, onUpdate, onSectionComplete }: DevelopmentTypeStepProps) {
  const developmentTypes = [
    {
      id: 'hybrid',
      name: 'Hybrid Development',
      description: 'Cross-platform apps with shared codebase',
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      features: ['Single codebase', 'Faster development', 'Cost-effective', 'Cross-platform compatibility']
    },
    {
      id: 'native',
      name: 'Native Development',
      description: 'Platform-specific apps for optimal performance',
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      features: ['Best performance', 'Platform-specific features', 'Native UI/UX', 'Full device access']
    }
  ]

  const handleSelection = (typeId: string) => {
    onUpdate({ developmentType: typeId as 'hybrid' | 'native' })
  }

  const hasSelection = () => {
    return data.developmentType !== undefined && data.developmentType !== null
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Step 1: Select Development Type
        </h2>
        <p className="text-gray-600">
          Choose between hybrid or native app development approach
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {developmentTypes.map((type) => (
          <div
            key={type.id}
            className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-lg ${
              data.developmentType === type.id
                ? 'border-primary-500 bg-primary-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => handleSelection(type.id)}
          >
            {data.developmentType === type.id && (
              <div className="absolute top-4 right-4">
                <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-4 mb-4">
              {type.icon}
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{type.name}</h3>
                <p className="text-sm text-gray-600">{type.description}</p>
              </div>
            </div>

            <ul className="space-y-2">
              {type.features.map((feature, index) => (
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

      {hasSelection() && (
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