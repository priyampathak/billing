import { NextRequest, NextResponse } from 'next/server'
import { connectToMongoose } from '@/lib/mongodb'
import Quotation from '@/lib/models/Quotation'
import { QuotationData } from '@/types/quotation'

// GET - Fetch all quotations
export async function GET() {
  try {
    await connectToMongoose()
    const quotations = await Quotation.find().sort({ createdAt: -1 })
    return NextResponse.json({ success: true, data: quotations })
  } catch (error) {
    console.error('Error fetching quotations:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch quotations' },
      { status: 500 }
    )
  }
}

// POST - Create a new quotation
export async function POST(request: NextRequest) {
  try {
    await connectToMongoose()
    const body: Partial<QuotationData> = await request.json()
    
    const quotation = new Quotation(body)
    await quotation.save()
    
    return NextResponse.json(
      { success: true, data: quotation },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating quotation:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create quotation' },
      { status: 500 }
    )
  }
}