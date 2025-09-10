import mongoose, { Schema, Document } from 'mongoose'
import { QuotationData } from '@/types/quotation'

export interface IQuotation extends Document, QuotationData {
  _id: string
}

const TechStackOptionSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { 
    type: String, 
    enum: ['frontend', 'backend', 'database', 'plugin', 'stack'],
    required: true 
  }
})

const FunctionalitySchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  selected: { type: Boolean, default: false }
})

const MaintenancePackageSchema = new Schema({
  type: { 
    type: String, 
    enum: ['custom', 'wordpress_shopify'],
    required: true 
  },
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 }
})

const CustomerInfoSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  company: { type: String },
  phone: { type: String }
})

const QuotationSchema = new Schema({
  category: { 
    type: String, 
    enum: ['web_development'],
    default: 'web_development'
  },
  platform: { 
    type: String, 
    enum: ['custom', 'wordpress', 'shopify', ''],
    default: ''
  },
  websiteType: { type: String, default: '' },
  selectedTechStack: {
    frontend: { type: Schema.Types.Mixed },
    backend: { type: Schema.Types.Mixed },
    database: { type: Schema.Types.Mixed },
    plugins: [{ type: Schema.Types.Mixed }],
    compatibleStack: [{ type: Schema.Types.Mixed }]
  },
  numberOfPages: { type: Number, default: 1 },
  pricePerPage: { type: Number, default: 300 },
  selectedFunctionalities: [{ type: Schema.Types.Mixed }],
  maintenancePackage: { type: Schema.Types.Mixed },
  subtotal: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  customDiscount: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  customerInfo: { type: Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

// Update the updatedAt field before saving
QuotationSchema.pre('save', function(next) {
  this.updatedAt = new Date()
  next()
})

export default mongoose.models.Quotation || mongoose.model<IQuotation>('Quotation', QuotationSchema)