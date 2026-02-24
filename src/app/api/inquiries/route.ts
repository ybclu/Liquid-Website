import { NextRequest, NextResponse } from 'next/server'
import getDatabase from '@/lib/db'

export const runtime = 'nodejs'

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'liquid-admin-2024'

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('x-admin-password')

    if (!authHeader || authHeader !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const db = getDatabase()

    const inquiries = db.prepare(`
      SELECT id, company_name, contact_name, email, phone_number, address, created_at
      FROM customers
      ORDER BY created_at DESC
    `).all()

    const total = (db.prepare('SELECT COUNT(*) as count FROM customers').get() as { count: number }).count

    const today = new Date().toISOString().split('T')[0]
    const todayCount = (db.prepare(
      "SELECT COUNT(*) as count FROM customers WHERE date(created_at) = ?"
    ).get(today) as { count: number }).count

    return NextResponse.json({ inquiries, total, todayCount })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch inquiries' },
      { status: 500 }
    )
  }
}
