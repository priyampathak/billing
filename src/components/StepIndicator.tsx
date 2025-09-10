import { cn } from '@/utils/cn'

interface StepIndicatorProps {
  currentStep: number
  totalSteps: number
}

const stepTitles = [
  'Category',
  'Platform', 
  'Website Type',
  'Tech Stack',
  'Website Size',
  'Features',
  'Maintenance',
  'Summary'
]

export default function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="w-full">
      {/* Progress Bar */}
      <div className="relative mb-6">
        <div className="flex items-center justify-between">
          {Array.from({ length: totalSteps }, (_, index) => {
            const stepNumber = index + 1
            const isActive = stepNumber === currentStep
            const isCompleted = stepNumber < currentStep
            
            return (
              <div key={stepNumber} className="flex flex-col items-center relative z-10">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 shadow-lg",
                    isActive && "bg-white text-primary-600 ring-4 ring-white/30 scale-110",
                    isCompleted && "bg-white text-green-600",
                    !isActive && !isCompleted && "bg-white/20 text-white/60"
                  )}
                >
                  {isCompleted ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    stepNumber
                  )}
                </div>
                
                {/* Step Title - Only show on larger screens */}
                <div className={cn(
                  "hidden md:block mt-2 text-xs font-medium text-center transition-all duration-300",
                  isActive && "text-white font-semibold",
                  isCompleted && "text-white/90",
                  !isActive && !isCompleted && "text-white/60"
                )}>
                  {stepTitles[index]}
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Progress Line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/20 -z-0">
          <div 
            className="h-full bg-white transition-all duration-500 ease-out"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          />
        </div>
      </div>
      
      {/* Current Step Info */}
      <div className="text-center">
        <div className="text-white/90 text-sm font-medium">
          Step {currentStep} of {totalSteps}
        </div>
        <div className="text-white text-lg font-semibold mt-1">
          {stepTitles[currentStep - 1]}
        </div>
      </div>
    </div>
  )
}