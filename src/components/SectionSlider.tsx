import { cn } from '@/utils/cn'

interface SectionSliderProps {
  sections: Array<{
    id: string
    title: string
    category: string
  }>
  activeSection: string
  completedSections: Set<string>
  onSectionChange: (sectionId: string) => void
  canAccessSection: (sectionId: string) => boolean
}

export default function SectionSlider({
  sections,
  activeSection,
  completedSections,
  onSectionChange,
  canAccessSection
}: SectionSliderProps) {
  const activeSectionIndex = sections.findIndex(section => section.id === activeSection)
  const progress = ((activeSectionIndex + 1) / sections.length) * 100

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-secondary-100 p-4 md:p-6">
      <div className="flex items-center justify-between mb-3 md:mb-4">
        <h3 className="text-base md:text-lg font-bold text-secondary-900">Progress</h3>
        <span className="text-xs md:text-sm text-secondary-500">
          {activeSectionIndex + 1} of {sections.length}
        </span>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-4 md:mb-6">
        <div className="flex justify-between text-xs text-secondary-500 mb-2">
          <span>Start</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <div className="w-full bg-secondary-100 rounded-full h-1.5 md:h-2">
          <div 
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-1.5 md:h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Section Slider */}
      <div className="space-y-2">
        {sections.map((section, index) => {
          const isActive = section.id === activeSection
          const isCompleted = completedSections.has(section.id)
          const canAccess = canAccessSection(section.id)
          const isCurrentCategory = sections[activeSectionIndex]?.category === section.category
          
          return (
            <button
              key={section.id}
              onClick={() => canAccess && onSectionChange(section.id)}
              disabled={!canAccess}
              className={cn(
                "w-full text-left p-2 md:p-3 rounded-lg md:rounded-xl transition-all duration-200",
                "flex items-center justify-between group",
                isActive && "bg-primary-50 border-2 border-primary-200 shadow-sm",
                !isActive && canAccess && "hover:bg-secondary-50 border border-transparent hover:border-secondary-200",
                !canAccess && "opacity-50 cursor-not-allowed",
                isCurrentCategory && !isActive && "bg-secondary-25"
              )}
            >
              <div className="flex items-center space-x-2 md:space-x-3">
                <div className={cn(
                  "w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors",
                  isCompleted && "bg-green-500 text-white",
                  isActive && !isCompleted && "bg-primary-500 text-white",
                  !isActive && !isCompleted && canAccess && "bg-secondary-200 text-secondary-600",
                  !canAccess && "bg-secondary-100 text-secondary-400"
                )}>
                  {isCompleted ? (
                    <svg className="w-2.5 h-2.5 md:w-3 md:h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className={cn(
                    "font-medium text-xs md:text-sm truncate",
                    isActive && "text-primary-700",
                    !isActive && canAccess && "text-secondary-700",
                    !canAccess && "text-secondary-400"
                  )}>
                    {section.title}
                  </div>
                  <div className={cn(
                    "text-xs truncate",
                    isActive && "text-primary-600",
                    !isActive && "text-secondary-500"
                  )}>
                    {section.category}
                  </div>
                </div>
              </div>
              
              {isActive && (
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              )}
            </button>
          )
        })}
      </div>
      
      {/* Navigation Buttons */}
      <div className="flex space-x-2 md:space-x-3 mt-4 md:mt-6">
        <button
          onClick={() => {
            const currentIndex = sections.findIndex(s => s.id === activeSection)
            if (currentIndex > 0) {
              onSectionChange(sections[currentIndex - 1].id)
            }
          }}
          disabled={activeSectionIndex === 0}
          className={cn(
            "flex-1 py-2 px-3 md:px-4 rounded-lg font-medium text-xs md:text-sm transition-all duration-200",
            "flex items-center justify-center space-x-1 md:space-x-2",
            activeSectionIndex === 0
              ? "bg-secondary-100 text-secondary-400 cursor-not-allowed"
              : "bg-secondary-600 text-white hover:bg-secondary-700 active:bg-secondary-800"
          )}
        >
          <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="hidden sm:inline">Previous</span>
          <span className="sm:hidden">Prev</span>
        </button>
        
        <button
          onClick={() => {
            const currentIndex = sections.findIndex(s => s.id === activeSection)
            if (currentIndex < sections.length - 1) {
              const nextSection = sections[currentIndex + 1]
              if (canAccessSection(nextSection.id)) {
                onSectionChange(nextSection.id)
              }
            }
          }}
          disabled={activeSectionIndex === sections.length - 1 || !canAccessSection(sections[activeSectionIndex + 1]?.id)}
          className={cn(
            "flex-1 py-2 px-3 md:px-4 rounded-lg font-medium text-xs md:text-sm transition-all duration-200",
            "flex items-center justify-center space-x-1 md:space-x-2",
            (activeSectionIndex === sections.length - 1 || !canAccessSection(sections[activeSectionIndex + 1]?.id))
              ? "bg-secondary-100 text-secondary-400 cursor-not-allowed"
              : "bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800"
          )}
        >
          <span className="hidden sm:inline">Next</span>
          <span className="sm:hidden">Next</span>
          <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}