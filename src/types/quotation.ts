export interface QuotationStep {
  step: number
  title: string
  completed: boolean
}

export interface TechStackOption {
  name: string
  price: number
  category: 'frontend' | 'backend' | 'database' | 'plugin' | 'stack'
}

export interface WebsiteType {
  name: string
  basePrice: number
}

export interface Functionality {
  name: string
  price: number
  selected: boolean
}

export interface MaintenancePackage {
  type: 'custom' | 'wordpress_shopify'
  price: number
  discount: number
}

export interface QuotationData {
  // Step 1: Category
  category: 'web_development' | 'app_development'
  
  // Step 2: Platform (Web Development)
  platform: 'custom' | 'wordpress' | 'shopify' | ''
  
  // Step 3: Website Type (Web Development)
  websiteType: 'business' | 'ecommerce' | 'portfolio' | 'booking' | 'crm' | 'blog' | 'nonprofit' | 'educational' | ''
  
  // Step 4: Tech Stack (Web Development)
  selectedTechStack: {
    frontend?: TechStackOption
    backend?: TechStackOption
    database?: TechStackOption
    plugins: TechStackOption[]
    compatibleStack: TechStackOption[]
  }
  
  // Step 5: Website Size (Web Development)
  numberOfPages: number
  
  // App Development Fields
  developmentType?: 'hybrid' | 'native' | ''
  appTechStack?: {
    selected?: TechStackOption
  }
  numberOfScreens?: number
  pricePerScreen?: number
  pricePerPage: number
  
  // Step 6: Functionalities
  selectedFunctionalities: Functionality[]
  
  // Step 7: Maintenance
  maintenancePackage?: MaintenancePackage
  
  // Step 8: Pricing
  subtotal: number
  discount: number
  customDiscount: number
  total: number
  
  // Metadata
  createdAt: Date
  updatedAt: Date
  customerInfo?: {
    name: string
    email: string
    company?: string
    phone?: string
  }
}

export interface QuotationSummary {
  lineItems: LineItem[]
  subtotal: number
  discount: number
  customDiscount: number
  total: number
}

export interface LineItem {
  description: string
  quantity: number
  unitPrice: number
  total: number
  category: string
}