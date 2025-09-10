import jsPDF from 'jspdf'
import { QuotationData, QuotationSummary } from '@/types/quotation'

export interface PDFQuotationData {
  quotationData: QuotationData
  summary: QuotationSummary
  quotationNumber?: string
  companyInfo?: {
    name: string
    address: string
    phone: string
    email: string
    website?: string
  }
}

const getTechStackSummary = (techStack: QuotationData['selectedTechStack']): string => {
  const parts: string[] = []
  
  if (techStack.frontend) parts.push(techStack.frontend.name)
  if (techStack.backend) parts.push(techStack.backend.name)
  if (techStack.database) parts.push(techStack.database.name)
  if (techStack.plugins?.length) {
    parts.push(...techStack.plugins.map(p => p.name))
  }
  if (techStack.compatibleStack?.length) {
    parts.push(...techStack.compatibleStack.map(s => s.name))
  }
  
  return parts.length > 0 ? parts.join(', ') : 'Not specified'
}

export const generateQuotationPDF = (data: PDFQuotationData): jsPDF => {
  const pdf = new jsPDF()
  const pageWidth = pdf.internal.pageSize.width
  const pageHeight = pdf.internal.pageSize.height
  let yPosition = 20

  // Company Header
  const companyInfo = data.companyInfo || {
    name: 'Your Company Name',
    address: '123 Business Street, City, State 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@yourcompany.com'
  }

  // Title
  pdf.setFontSize(24)
  pdf.setFont('helvetica', 'bold')
  pdf.text('QUOTATION', pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 15

  // Company Info
  pdf.setFontSize(12)
  pdf.setFont('helvetica', 'normal')
  pdf.text(companyInfo.name, pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 6
  pdf.text(companyInfo.address, pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 6
  pdf.text(`${companyInfo.phone} | ${companyInfo.email}`, pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 20

  // Quotation Details
  pdf.setFontSize(10)
  pdf.text(`Quotation #: ${data.quotationNumber || 'QUO-' + Date.now()}`, 20, yPosition)
  pdf.text(`Date: ${new Date().toLocaleDateString()}`, pageWidth - 60, yPosition)
  yPosition += 15

  // Project Overview
  pdf.setFontSize(14)
  pdf.setFont('helvetica', 'bold')
  pdf.text('Project Overview', 20, yPosition)
  yPosition += 10

  pdf.setFontSize(10)
  pdf.setFont('helvetica', 'normal')
  
  const projectDetails = [
    `Service Category: ${data.quotationData.category || 'Web Development'}`,
    `Platform: ${data.quotationData.platform || 'Not specified'}`,
    `Website Type: ${data.quotationData.websiteType || 'Not specified'}`,
    `Number of Pages: ${data.quotationData.numberOfPages || 'Not specified'}`,
    `Tech Stack: ${getTechStackSummary(data.quotationData.selectedTechStack)}`
  ]

  projectDetails.forEach(detail => {
    pdf.text(detail, 20, yPosition)
    yPosition += 6
  })

  yPosition += 10

  // Cost Breakdown
  pdf.setFontSize(14)
  pdf.setFont('helvetica', 'bold')
  pdf.text('Cost Breakdown', 20, yPosition)
  yPosition += 10

  // Table headers
  pdf.setFontSize(10)
  pdf.setFont('helvetica', 'bold')
  pdf.text('Description', 20, yPosition)
  pdf.text('Amount', pageWidth - 60, yPosition)
  yPosition += 8

  // Draw line under headers
  pdf.line(20, yPosition - 2, pageWidth - 20, yPosition - 2)
  yPosition += 5

  // Line items
  pdf.setFont('helvetica', 'normal')
  data.summary.lineItems.forEach(item => {
    pdf.text(item.description, 20, yPosition)
    pdf.text(`$${item.total.toFixed(2)}`, pageWidth - 60, yPosition)
    yPosition += 6
  })

  yPosition += 10

  // Totals
  pdf.line(pageWidth - 100, yPosition - 5, pageWidth - 20, yPosition - 5)
  
  pdf.setFont('helvetica', 'normal')
  pdf.text('Subtotal:', pageWidth - 100, yPosition)
  pdf.text(`$${data.summary.subtotal.toFixed(2)}`, pageWidth - 60, yPosition)
  yPosition += 6

  if (data.summary.discount > 0) {
    pdf.text('Maintenance Discount:', pageWidth - 100, yPosition)
    pdf.text(`-$${data.summary.discount.toFixed(2)}`, pageWidth - 60, yPosition)
    yPosition += 6
  }

  if (data.summary.customDiscount > 0) {
    pdf.text('Custom Discount:', pageWidth - 100, yPosition)
    pdf.text(`-$${data.summary.customDiscount.toFixed(2)}`, pageWidth - 60, yPosition)
    yPosition += 6
  }

  // Total
  pdf.setFont('helvetica', 'bold')
  pdf.line(pageWidth - 100, yPosition, pageWidth - 20, yPosition)
  yPosition += 8
  pdf.text('TOTAL:', pageWidth - 100, yPosition)
  pdf.text(`$${data.summary.total.toFixed(2)}`, pageWidth - 60, yPosition)
  yPosition += 15

  // Maintenance Package (if selected)
  if (data.quotationData.maintenancePackage) {
    pdf.setFontSize(14)
    pdf.setFont('helvetica', 'bold')
    pdf.text('Maintenance Package', 20, yPosition)
    yPosition += 10

    pdf.setFontSize(10)
    pdf.setFont('helvetica', 'normal')
    pdf.text(`Package Type: ${data.quotationData.maintenancePackage.type}`, 20, yPosition)
    yPosition += 6
    pdf.text(`Monthly Cost: $${data.quotationData.maintenancePackage.price.toFixed(2)}`, 20, yPosition)
    yPosition += 6
    if (data.quotationData.maintenancePackage.discount > 0) {
      pdf.text(`Project Discount: ${data.quotationData.maintenancePackage.discount}%`, 20, yPosition)
      yPosition += 6
    }
    yPosition += 10
  }

  // Terms and Conditions
  if (yPosition > pageHeight - 60) {
    pdf.addPage()
    yPosition = 20
  }

  pdf.setFontSize(12)
  pdf.setFont('helvetica', 'bold')
  pdf.text('Terms & Conditions', 20, yPosition)
  yPosition += 10

  pdf.setFontSize(9)
  pdf.setFont('helvetica', 'normal')
  const terms = [
    '1. This quotation is valid for 30 days from the date of issue.',
    '2. 50% deposit required to commence work, balance due upon completion.',
    '3. Additional features not specified may incur extra charges.',
    '4. Timeline estimates are subject to client feedback and approval cycles.',
    '5. Maintenance packages are billed monthly and can be cancelled with 30 days notice.'
  ]

  terms.forEach(term => {
    const lines = pdf.splitTextToSize(term, pageWidth - 40)
    pdf.text(lines, 20, yPosition)
    yPosition += lines.length * 5
  })

  return pdf
}

export const downloadQuotationPDF = (data: PDFQuotationData, filename?: string) => {
  const pdf = generateQuotationPDF(data)
  const fileName = filename || `quotation-${Date.now()}.pdf`
  pdf.save(fileName)
}