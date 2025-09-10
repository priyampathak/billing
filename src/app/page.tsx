'use client'

import { useState } from 'react'
import QuotationBuilder from '@/components/QuotationBuilder'

export default function Home() {
  return (
    <div className="px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Dynamic Quotation & Billing System
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Configure your web development services and get instant quotations with detailed breakdowns.
        </p>
      </div>
      
      <QuotationBuilder />
    </div>
  )
}