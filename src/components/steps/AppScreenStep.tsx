import { QuotationData } from '@/types/quotation'
import { useState, useEffect } from 'react'

interface AppScreenStepProps {
  data: Partial<QuotationData>
  onUpdate: (updates: Partial<QuotationData>) => void
  onSectionComplete?: () => void
}

export default function AppScreenStep({ data, onUpdate, onSectionComplete }: AppScreenStepProps) {
  const [screenCount, setScreenCount] = useState<number>(data.numberOfScreens || 0)
  const [inputValue, setInputValue] = useState<string>(String(data.numberOfScreens || 0))
  
  // Base price per screen
  const basePricePerScreen = 300
  
  // Calculate dynamic price per screen based on volume discounts
  const calculatePricePerScreen = (screens: number): number => {
    if (screens <= 5) return basePricePerScreen
    if (screens <= 10) return Math.round(basePricePerScreen * 0.9) // 10% discount
    if (screens <= 20) return Math.round(basePricePerScreen * 0.8) // 20% discount
    if (screens <= 50) return Math.round(basePricePerScreen * 0.7) // 30% discount
    return Math.round(basePricePerScreen * 0.6) // 40% discount for 50+ screens
  }
  
  const pricePerScreen = calculatePricePerScreen(screenCount)
  const totalPrice = screenCount * pricePerScreen
  
  // Update quotation data when screen count changes
  useEffect(() => {
    onUpdate({
      numberOfScreens: screenCount,
      pricePerScreen: pricePerScreen
    })
  }, [screenCount, pricePerScreen, onUpdate])
  
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    setScreenCount(value)
    setInputValue(String(value))
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    
    const numValue = parseInt(value)
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
      setScreenCount(numValue)
    }
  }
  
  const handleInputBlur = () => {
    const numValue = parseInt(inputValue)
    if (isNaN(numValue) || numValue < 0) {
      setInputValue('0')
      setScreenCount(0)
    } else if (numValue > 100) {
      setInputValue('100')
      setScreenCount(100)
    }
  }
  
  const handleDone = () => {
    if (onSectionComplete) {
      onSectionComplete()
    }
  }
  
  const isSelectionMade = screenCount >= 1

  return (
    <div className="space-y-6 relative">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Screen Quantity
        </h2>
        <p className="text-gray-600">
          How many screens will your app have?
        </p>
      </div>

      {/* Screen Count Selector */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="space-y-6">
          {/* Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">Number of Screens</label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={inputValue}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  className="w-20 px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <span className="text-sm text-gray-500">screens</span>
              </div>
            </div>
            
            <div className="relative">
              <input
                type="range"
                min="0"
                max="100"
                value={screenCount}
                onChange={handleSliderChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0</span>
                <span>25</span>
                <span>50</span>
                <span>75</span>
                <span>100</span>
              </div>
            </div>
          </div>

          {/* Pricing Information */}
          {screenCount > 0 && (
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Screens:</span>
                <span className="font-medium">{screenCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Price per screen:</span>
                <span className="font-medium">${pricePerScreen}</span>
              </div>
              {screenCount > 5 && (
                <div className="flex justify-between items-center text-green-600">
                  <span className="text-sm">Volume discount:</span>
                  <span className="font-medium">
                    {screenCount <= 10 ? '10%' : 
                     screenCount <= 20 ? '20%' : 
                     screenCount <= 50 ? '30%' : '40%'}
                  </span>
                </div>
              )}
              <div className="border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Total:</span>
                  <span className="font-bold text-lg text-primary-600">
                    ${totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Screen Count Suggestions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[5, 10, 15, 20].map((count) => (
              <button
                key={count}
                onClick={() => {
                  setScreenCount(count)
                  setInputValue(String(count))
                }}
                className={`p-3 text-center rounded-lg border transition-all duration-200 ${
                  screenCount === count
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <div className="font-semibold">{count}</div>
                <div className="text-xs text-gray-500">screens</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Screen Examples */}
      <div className="bg-blue-50 rounded-xl p-6">
        <h3 className="font-semibold text-blue-900 mb-3">Common App Screen Examples</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Basic Screens (5-10)</h4>
            <ul className="space-y-1 text-blue-700">
              <li>• Login/Registration</li>
              <li>• Home/Dashboard</li>
              <li>• Profile</li>
              <li>• Settings</li>
              <li>• About/Help</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Advanced Screens (15-20+)</h4>
            <ul className="space-y-1 text-blue-700">
              <li>• Product/Service Listings</li>
              <li>• Search & Filters</li>
              <li>• Shopping Cart/Checkout</li>
              <li>• Notifications</li>
              <li>• Analytics/Reports</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Done Button */}
      {isSelectionMade && (
        <div className="flex justify-center pt-6">
          <button
            onClick={handleDone}
            className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            Done
          </button>
        </div>
      )}

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3B82F6;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3B82F6;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  )
}