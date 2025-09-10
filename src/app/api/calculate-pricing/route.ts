import { NextRequest, NextResponse } from 'next/server'
import { QuotationData, QuotationSummary, LineItem } from '@/types/quotation'

// POST - Calculate pricing based on quotation data
export async function POST(request: NextRequest) {
  try {
    const quotationData: Partial<QuotationData> = await request.json()
    
    const lineItems: LineItem[] = []
    let subtotal = 0
    
    // Platform base cost
    if (quotationData.platform) {
      let platformCost = 0
      let platformName = ''
      
      switch (quotationData.platform) {
        case 'custom':
          platformCost = 0 // Base cost included in tech stack
          platformName = 'Custom Development'
          break
        case 'wordpress':
          platformCost = 2000
          platformName = 'WordPress Development'
          break
        case 'shopify':
          platformCost = 2000
          platformName = 'Shopify Development'
          break
      }
      
      if (platformCost > 0) {
        lineItems.push({
          description: platformName,
          quantity: 1,
          unitPrice: platformCost,
          total: platformCost,
          category: 'Platform'
        })
        subtotal += platformCost
      }
    }
    
    // Tech Stack costs
    if (quotationData.selectedTechStack) {
      const { frontend, backend, database, plugins, compatibleStack } = quotationData.selectedTechStack
      
      if (frontend) {
        lineItems.push({
          description: `Frontend: ${frontend.name}`,
          quantity: 1,
          unitPrice: frontend.price,
          total: frontend.price,
          category: 'Tech Stack'
        })
        subtotal += frontend.price
      }
      
      if (backend) {
        lineItems.push({
          description: `Backend: ${backend.name}`,
          quantity: 1,
          unitPrice: backend.price,
          total: backend.price,
          category: 'Tech Stack'
        })
        subtotal += backend.price
      }
      
      if (database) {
        lineItems.push({
          description: `Database: ${database.name}`,
          quantity: 1,
          unitPrice: database.price,
          total: database.price,
          category: 'Tech Stack'
        })
        subtotal += database.price
      }
      
      if (plugins && plugins.length > 0) {
        plugins.forEach(plugin => {
          lineItems.push({
            description: `Plugin: ${plugin.name}`,
            quantity: 1,
            unitPrice: plugin.price,
            total: plugin.price,
            category: 'Plugins'
          })
          subtotal += plugin.price
        })
      }
      
      if (compatibleStack && compatibleStack.length > 0) {
        compatibleStack.forEach(stack => {
          lineItems.push({
            description: `Stack: ${stack.name}`,
            quantity: 1,
            unitPrice: stack.price,
            total: stack.price,
            category: 'Compatible Stack'
          })
          subtotal += stack.price
        })
      }
    }
    
    // Website pages cost
    if (quotationData.numberOfPages && quotationData.pricePerPage) {
      const pagesCost = quotationData.numberOfPages * quotationData.pricePerPage
      lineItems.push({
        description: `Website Pages (${quotationData.numberOfPages} pages)`,
        quantity: quotationData.numberOfPages,
        unitPrice: quotationData.pricePerPage,
        total: pagesCost,
        category: 'Pages'
      })
      subtotal += pagesCost
    }
    
    // Functionalities cost
    if (quotationData.selectedFunctionalities && quotationData.selectedFunctionalities.length > 0) {
      quotationData.selectedFunctionalities.forEach(functionality => {
        if (functionality.selected) {
          lineItems.push({
            description: functionality.name,
            quantity: 1,
            unitPrice: functionality.price,
            total: functionality.price,
            category: 'Functionality'
          })
          subtotal += functionality.price
        }
      })
    }
    
    // Maintenance package
    if (quotationData.maintenancePackage) {
      lineItems.push({
        description: `Maintenance Package (${quotationData.maintenancePackage.type})`,
        quantity: 1,
        unitPrice: quotationData.maintenancePackage.price,
        total: quotationData.maintenancePackage.price,
        category: 'Maintenance'
      })
      subtotal += quotationData.maintenancePackage.price
    }
    
    // Calculate discounts
    let totalDiscount = 0
    
    // Maintenance bundle discount (applied to project cost, not maintenance cost)
    if (quotationData.maintenancePackage && quotationData.maintenancePackage.discount > 0) {
      const projectCost = subtotal - (quotationData.maintenancePackage.price || 0)
      const bundleDiscount = projectCost * (quotationData.maintenancePackage.discount / 100)
      totalDiscount += bundleDiscount
    }
    
    // Custom discount
    if (quotationData.customDiscount) {
      totalDiscount += quotationData.customDiscount
    }
    
    const total = subtotal - totalDiscount
    
    // Separate maintenance discount from custom discount for clarity
    const maintenanceDiscount = quotationData.maintenancePackage && quotationData.maintenancePackage.discount > 0 ? 
      (subtotal - quotationData.maintenancePackage.price) * (quotationData.maintenancePackage.discount / 100) : 0
    
    const summary: QuotationSummary = {
      lineItems,
      subtotal,
      discount: maintenanceDiscount,
      customDiscount: quotationData.customDiscount || 0,
      total: Math.max(0, total) // Ensure total is never negative
    }
    
    return NextResponse.json({ success: true, data: summary })
  } catch (error) {
    console.error('Error calculating pricing:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to calculate pricing' },
      { status: 500 }
    )
  }
}