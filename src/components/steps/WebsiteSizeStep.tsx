import { QuotationData } from '@/types/quotation'
import { useState, useEffect } from 'react'

interface WebsiteSizeStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
}

export default function WebsiteSizeStep({ data, onUpdate, onSectionComplete }: WebsiteSizeStepProps) {
  const [pageCount, setPageCount] = useState<number>(data.numberOfPages || 0)
  const [inputValue, setInputValue] = useState<string>(String(data.numberOfPages || 0))
  
  // Base price per page (can be adjusted based on business logic)
  const basePricePerPage = 200
  
  // Calculate dynamic price per page based on volume discounts
  const calculatePricePerPage = (pages: number): number => {
    if (pages <= 5) return basePricePerPage
    if (pages <= 10) return Math.round(basePricePerPage * 0.9) // 10% discount
    if (pages <= 20) return Math.round(basePricePerPage * 0.8) // 20% discount
    if (pages <= 50) return Math.round(basePricePerPage * 0.7) // 30% discount
    return Math.round(basePricePerPage * 0.6) // 40% discount for 50+ pages
  }
  
  const pricePerPage = calculatePricePerPage(pageCount)
  const totalPrice = pageCount * pricePerPage
  
  // Update quotation data when page count changes
  useEffect(() => {
    onUpdate({
      numberOfPages: pageCount,
      pricePerPage: pricePerPage
    })
  }, [pageCount, pricePerPage, onUpdate])
  
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    setPageCount(value)
    setInputValue(String(value))
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    
    const numValue = parseInt(value)
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
      setPageCount(numValue)
    }
  }
  
  const handleInputBlur = () => {
    const numValue = parseInt(inputValue)
    if (isNaN(numValue) || numValue < 0) {
      setInputValue('0')
      setPageCount(0)
    } else if (numValue > 100) {
      setInputValue('100')
      setPageCount(100)
    }
  }
  
  const handleDone = () => {
    if (onSectionComplete) {
      onSectionComplete()
    }
  }
  
  const isSelectionMade = pageCount >= 1

  return (
    <div className="space-y-6 relative">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Website Size
        </h2>
        <p className="text-gray-600">
          How many pages will your website have?
        </p>
      </div>

      {/* Page Count Slider Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Select Number of Pages
        </h3>
        
        {/* Slider with Visual Indicators */}
        <div className="space-y-4">
          <div className="relative">
            <input
              type="range"
              min="0"
              max="100"
              value={pageCount}
              onChange={handleSliderChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(pageCount / 100) * 100}%, #e5e7eb ${(pageCount / 100) * 100}%, #e5e7eb 100%)`
              }}
            />
            
            {/* Min/Max Labels */}
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span className="flex flex-col items-center">
                <span className="font-medium">0</span>
                <span className="text-xs">Start</span>
              </span>
              <span className="flex flex-col items-center">
                <span className="font-medium">100</span>
                <span className="text-xs">Maximum</span>
              </span>
            </div>
          </div>
          
          {/* Synchronized Input Field */}
          <div className="flex items-center justify-center space-x-4">
            <label htmlFor="pageInput" className="text-sm font-medium text-gray-700">
              Pages:
            </label>
            <input
              type="number"
              id="pageInput"
              min="0"
              max="100"
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              className="w-20 px-3 py-2 text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        
        {/* Real-time Pricing Display */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-blue-600 font-medium">Pages Selected</p>
              <p className="text-2xl font-bold text-blue-800">{pageCount}</p>
            </div>
            <div>
              <p className="text-sm text-blue-600 font-medium">Price per Page</p>
              <p className="text-2xl font-bold text-blue-800">${pricePerPage}</p>
              {pageCount > 5 && (
                <p className="text-xs text-green-600 font-medium">
                  Volume discount applied!
                </p>
              )}
            </div>
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Cost</p>
              <p className="text-2xl font-bold text-blue-800">${totalPrice.toLocaleString()}</p>
            </div>
          </div>
          
          {/* Volume Discount Information */}
          {pageCount > 5 && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-sm text-green-800 font-medium">
                🎉 Volume Discount Applied!
              </p>
              <p className="text-xs text-green-700 mt-1">
                {pageCount <= 10 && "10% discount for 6-10 pages"}
                {pageCount > 10 && pageCount <= 20 && "20% discount for 11-20 pages"}
                {pageCount > 20 && pageCount <= 50 && "30% discount for 21-50 pages"}
                {pageCount > 50 && "40% discount for 50+ pages"}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Pricing Information */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Pricing Information
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>
                The base price includes standard pages with basic content. Additional costs may apply for:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Complex custom pages or layouts</li>
                <li>Advanced functionality per page</li>
                <li>E-commerce product pages (calculated separately)</li>
                <li>Multi-language content</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Done Button */}
      {isSelectionMade && (
        <div className="flex justify-end">
          <button
            onClick={handleDone}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 shadow-sm"
          >
            Done
          </button>
        </div>
      )}
    </div>
  )
}