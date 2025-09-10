import { QuotationData, QuotationSummary as PricingSummaryType } from '@/types/quotation'
import { cn } from '@/utils/cn'

interface PricingSummaryProps {
  data: Partial<QuotationData>
  summary: PricingSummaryType | null
  onExportPDF?: () => void
  onSaveQuotation?: () => void
  compact?: boolean
}

export default function PricingSummary({ 
  data, 
  summary, 
  onExportPDF, 
  onSaveQuotation,
  compact = false
}: PricingSummaryProps) {
  if (!summary) {
    return (
      <div className={cn(
        "bg-white rounded-2xl shadow-lg border border-secondary-100",
        compact ? "p-4" : "p-8"
      )}>
        <div className={cn(
          "flex items-center",
          compact ? "mb-4" : "mb-6"
        )}>
          <div className={cn(
            "bg-primary-100 rounded-lg flex items-center justify-center mr-3",
            compact ? "w-6 h-6" : "w-8 h-8"
          )}>
            <svg className={cn(
              "text-primary-600",
              compact ? "w-4 h-4" : "w-5 h-5"
            )} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className={cn(
            "font-bold text-secondary-900",
            compact ? "text-lg" : "text-xl"
          )}>
            Pricing Summary
          </h3>
        </div>
        
        <div className={cn(
          "text-center",
          compact ? "py-8" : "py-12"
        )}>
          <div className="relative">
            <div className={cn(
              "animate-spin rounded-full border-4 border-primary-100 border-t-primary-500 mx-auto mb-4",
              compact ? "h-8 w-8" : "h-12 w-12"
            )}></div>
            <div className="absolute inset-0 rounded-full bg-primary-50 opacity-20 animate-pulse"></div>
          </div>
          <p className={cn(
            "text-secondary-500 font-medium",
            compact ? "text-sm" : "text-base"
          )}>Calculating your custom pricing...</p>
          <p className={cn(
            "text-secondary-400 mt-2",
            compact ? "text-xs" : "text-sm"
          )}>This may take a few moments</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      "bg-white rounded-2xl shadow-lg border border-secondary-100",
      compact ? "p-4" : "p-8"
    )}>
      <div className={cn(
        "flex items-center justify-between",
        compact ? "mb-4" : "mb-6"
      )}>
        <div className="flex items-center">
          <div className={cn(
            "bg-primary-100 rounded-lg flex items-center justify-center mr-3",
            compact ? "w-6 h-6" : "w-8 h-8"
          )}>
            <svg className={cn(
              "text-primary-600",
              compact ? "w-4 h-4" : "w-5 h-5"
            )} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className={cn(
            "font-bold text-secondary-900",
            compact ? "text-lg" : "text-xl"
          )}>
            Pricing Summary
          </h3>
        </div>
        <div className="flex items-center space-x-2">
          <div className={cn(
            "bg-green-400 rounded-full animate-pulse",
            compact ? "w-2 h-2" : "w-3 h-3"
          )}></div>
          <span className={cn(
            "text-secondary-500",
            compact ? "text-xs" : "text-sm"
          )}>Live pricing</span>
        </div>
      </div>
      
      <div className={cn(
        compact ? "space-y-2" : "space-y-4"
      )}>
        {summary.lineItems.map((item, index) => (
          <div key={index} className="group">
            <div className={cn(
              "flex justify-between items-center rounded-xl hover:bg-secondary-50 transition-colors duration-200",
              compact ? "py-2 px-3" : "py-3 px-4"
            )}>
              <div className="flex items-center">
                <div className={cn(
                  "bg-primary-400 rounded-full group-hover:bg-primary-500 transition-colors",
                  compact ? "w-1.5 h-1.5 mr-2" : "w-2 h-2 mr-3"
                )}></div>
                <span className={cn(
                  "text-secondary-700 font-medium",
                  compact ? "text-sm" : "text-base"
                )}>{item.description}</span>
              </div>
              <span className={cn(
                "font-bold text-secondary-900",
                compact ? "text-base" : "text-lg"
              )}>
                ${item.total.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
        
        {(summary.discount > 0 || summary.customDiscount > 0) && (
          <div className={cn(
            "bg-green-50 rounded-xl border border-green-100",
            compact ? "p-3" : "p-4"
          )}>
            <div className={cn(
              "flex items-center",
              compact ? "mb-2" : "mb-3"
            )}>
              <svg className={cn(
                "text-green-600 mr-2",
                compact ? "w-4 h-4" : "w-5 h-5"
              )} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <h4 className={cn(
                "font-semibold text-green-800",
                compact ? "text-xs" : "text-sm"
              )}>Applied Discounts</h4>
            </div>
            {summary.discount > 0 && (
              <div className={cn(
                "flex justify-between items-center",
                compact ? "py-1" : "py-2"
              )}>
                <span className={cn(
                  "text-green-700 font-medium",
                  compact ? "text-xs" : "text-sm"
                )}>Maintenance Package Discount</span>
                <span className={cn(
                  "font-bold text-green-700",
                  compact ? "text-xs" : "text-sm"
                )}>
                  -${summary.discount.toLocaleString()}
                </span>
              </div>
            )}
            {summary.customDiscount > 0 && (
              <div className={cn(
                "flex justify-between items-center",
                compact ? "py-1" : "py-2"
              )}>
                <span className={cn(
                  "text-green-700 font-medium",
                  compact ? "text-xs" : "text-sm"
                )}>Custom Discount</span>
                <span className={cn(
                  "font-bold text-green-700",
                  compact ? "text-xs" : "text-sm"
                )}>
                  -${summary.customDiscount.toLocaleString()}
                </span>
              </div>
            )}
          </div>
        )}
        
        <div className={cn(
          "bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl border border-primary-200",
          compact ? "p-4" : "p-6"
        )}>
          <div className="flex justify-between items-center">
            <div>
              <span className={cn(
                "font-semibold text-secondary-900",
                compact ? "text-base" : "text-lg"
              )}>Project Total</span>
              <p className={cn(
                "text-secondary-600 mt-1",
                compact ? "text-xs" : "text-sm"
              )}>Includes all selected features</p>
            </div>
            <div className="text-right">
              <span className={cn(
                "font-bold text-primary-600",
                compact ? "text-xl" : "text-3xl"
              )}>
                ${summary.total.toLocaleString()}
              </span>
              <p className={cn(
                "text-primary-600 mt-1",
                compact ? "text-xs" : "text-sm"
              )}>USD</p>
            </div>
          </div>
        </div>
      </div>
      
      {(onExportPDF || onSaveQuotation) && (
        <div className={cn(
          compact ? "mt-4 space-y-2" : "mt-8 space-y-3"
        )}>
          {onSaveQuotation && (
            <button
              onClick={onSaveQuotation}
              className={cn(
                "w-full bg-primary-600 text-white rounded-xl font-semibold",
                "hover:bg-primary-700 active:bg-primary-800",
                "transition-all duration-200 transform hover:scale-105 active:scale-95",
                "shadow-lg hover:shadow-xl",
                "flex items-center justify-center space-x-2",
                compact ? "py-3 px-4 text-sm" : "py-4 px-6 text-base"
              )}
            >
              <svg className={cn(
                compact ? "w-4 h-4" : "w-5 h-5"
              )} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span>Save Quotation</span>
            </button>
          )}
          {onExportPDF && (
            <button
              onClick={onExportPDF}
              className={cn(
                "w-full bg-secondary-600 text-white rounded-xl font-semibold",
                "hover:bg-secondary-700 active:bg-secondary-800",
                "transition-all duration-200 transform hover:scale-105 active:scale-95",
                "shadow-lg hover:shadow-xl",
                "flex items-center justify-center space-x-2",
                compact ? "py-3 px-4 text-sm" : "py-4 px-6 text-base"
              )}
            >
              <svg className={cn(
                compact ? "w-4 h-4" : "w-5 h-5"
              )} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Export PDF</span>
            </button>
          )}
        </div>
      )}
      
      {/* Trust indicators */}
      {!compact && (
        <div className="mt-6 pt-6 border-t border-secondary-100">
          <div className="flex items-center justify-center space-x-6 text-sm text-secondary-500">
            <div className="flex items-center">
              <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Secure</span>
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 text-blue-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Accurate</span>
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 text-purple-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span>Real-time</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}