import { NextRequest, NextResponse } from 'next/server'
import getDatabase from '@/lib/db'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { companyName, contactName, email, phoneNumber, address } = body

    // Validate required fields
    if (!companyName || !contactName || !email || !phoneNumber || !address) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Get database instance
    const db = getDatabase()

    // Insert into database
    const stmt = db.prepare(`
      INSERT INTO customers (company_name, contact_name, email, phone_number, address)
      VALUES (?, ?, ?, ?, ?)
    `)

    const result = stmt.run(companyName, contactName, email, phoneNumber, address)

    return NextResponse.json(
      {
        success: true,
        message: 'Customer information submitted successfully',
        id: result.lastInsertRowid,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json(
      { error: 'Failed to submit customer information' },
      { status: 500 }
    )
  }
}

