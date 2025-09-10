import { NextRequest, NextResponse } from 'next/server'
import { connectToMongoose } from '@/lib/mongodb'
import Quotation from '@/lib/models/Quotation'
import { QuotationData } from '@/types/quotation'

// GET - Fetch a specific quotation by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToMongoose()
    const quotation = await Quotation.findById(params.id)
    
    if (!quotation) {
      return NextResponse.json(
        { success: false, error: 'Quotation not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ success: true, data: quotation })
  } catch (error) {
    console.error('Error fetching quotation:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch quotation' },
      { status: 500 }
    )
  }
}

// PUT - Update a specific quotation
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToMongoose()
    const body: Partial<QuotationData> = await request.json()
    
    const quotation = await Quotation.findByIdAndUpdate(
      params.id,
      { ...body, updatedAt: new Date() },
      { new: true, runValidators: true }
    )
    
    if (!quotation) {
      return NextResponse.json(
        { success: false, error: 'Quotation not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ success: true, data: quotation })
  } catch (error) {
    console.error('Error updating quotation:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update quotation' },
      { status: 500 }
    )
  }
}

// DELETE - Delete a specific quotation
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToMongoose()
    const quotation = await Quotation.findByIdAndDelete(params.id)
    
    if (!quotation) {
      return NextResponse.json(
        { success: false, error: 'Quotation not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(
      { success: true, message: 'Quotation deleted successfully' }
    )
  } catch (error) {
    console.error('Error deleting quotation:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete quotation' },
      { status: 500 }
    )
  }
}