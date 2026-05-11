import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import Razorpay from 'razorpay'
import { google } from 'googleapis'
import jsPDF from 'jspdf'
import { randomUUID } from 'node:crypto'

const app = express()
app.use(cors())
app.use(express.json({ limit: '10mb' }))

const memory = {
  products: [],
  orders: [],
  customers: [],
  enquiries: [],
  coupons: [{ code: 'HANDMADE15', discountPercent: 15, active: true }]
}

const razorpay = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  ? new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })
  : null

const signToken = (user) => jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'dev-handcraft-secret', { expiresIn: '8h' })
const requireAdmin = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev-handcraft-secret')
    if (payload.role !== 'admin') return res.status(403).json({ message: 'Admin access required' })
    req.user = payload
    return next()
  } catch {
    return res.status(401).json({ message: 'Invalid or missing token' })
  }
}

async function appendSheetRow(tab, values) {
  if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY || !process.env.GOOGLE_SHEET_ID) {
    console.log(`[sheets:dry-run] ${tab}`, values)
    return { dryRun: true }
  }
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
  })
  const sheets = google.sheets({ version: 'v4', auth })
  return sheets.spreadsheets.values.append({ spreadsheetId: process.env.GOOGLE_SHEET_ID, range: `${tab}!A:Z`, valueInputOption: 'USER_ENTERED', requestBody: { values: [values] } })
}

app.post('/api/auth/register', async (req, res) => {
  const passwordHash = await bcrypt.hash(req.body.password, 10)
  const user = { id: randomUUID(), name: req.body.name, email: req.body.email, phone: req.body.phone, role: 'customer', passwordHash }
  memory.customers.push(user)
  await appendSheetRow('Customers', [user.name, user.email, user.phone, new Date().toISOString()])
  res.json({ token: signToken(user), user: { id: user.id, name: user.name, email: user.email } })
})

app.post('/api/admin/login', async (req, res) => {
  const ok = req.body.email === (process.env.ADMIN_EMAIL || 'admin@handcraft.test') && req.body.password === (process.env.ADMIN_PASSWORD || 'admin123')
  if (!ok) return res.status(401).json({ message: 'Invalid admin credentials' })
  res.json({ token: signToken({ id: 'admin', role: 'admin' }) })
})

app.post('/api/payments/create-order', async (req, res) => {
  const amount = Math.round(req.body.amount * 100)
  if (!razorpay) return res.json({ id: `dry_${Date.now()}`, amount, currency: 'INR', key: 'rzp_test_demo', dryRun: true })
  const order = await razorpay.orders.create({ amount, currency: 'INR', receipt: req.body.receipt || `HC-${Date.now()}` })
  res.json(order)
})

app.post('/api/payments/confirm', async (req, res) => {
  const order = { id: `HC-${Date.now()}`, ...req.body, paymentStatus: req.body.paymentStatus || 'Paid', deliveryStatus: 'Processing', orderDate: new Date().toISOString() }
  memory.orders.push(order)
  await appendSheetRow('Orders', [order.customerName, order.phone, order.address, order.productOrdered, order.amountPaid, order.paymentStatus, order.orderDate, order.deliveryStatus])
  res.json({ order, invoiceId: `HC-INV-${Date.now()}` })
})

app.post('/api/payments/failed', async (req, res) => {
  await appendSheetRow('FailedPayments', [req.body.customerName, req.body.phone, req.body.amount, req.body.reason, new Date().toISOString()])
  res.json({ captured: true, retryUrl: '/checkout' })
})

app.get('/api/invoices/:orderId', (req, res) => {
  const doc = new jsPDF()
  doc.text('HandCraft Boutique Invoice', 20, 20)
  doc.text(`Order: ${req.params.orderId}`, 20, 34)
  doc.text('Thank you for supporting handmade artisans.', 20, 48)
  res.setHeader('Content-Type', 'application/pdf')
  res.send(Buffer.from(doc.output('arraybuffer')))
})

app.post('/api/enquiries', async (req, res) => {
  const enquiry = { id: randomUUID(), ...req.body, createdAt: new Date().toISOString() }
  memory.enquiries.push(enquiry)
  await appendSheetRow('Enquiries', [enquiry.name, enquiry.phone, enquiry.type, enquiry.address, enquiry.message, enquiry.createdAt])
  res.json({ enquiry, sheetSynced: true })
})

app.get('/api/admin/dashboard', requireAdmin, (req, res) => {
  res.json({ totalSales: 1240000, orders: memory.orders, customers: memory.customers.length, inventory: memory.products, coupons: memory.coupons, analytics: { monthlyGrowth: 28, conversionRate: 14.2, topProducts: ['Gift Hamper', 'Kurta Set', 'Elephant Toy'] } })
})

app.post('/api/admin/products', requireAdmin, (req, res) => {
  const product = { id: randomUUID(), ...req.body, createdAt: new Date().toISOString() }
  memory.products.push(product)
  appendSheetRow('Inventory', [product.name, product.category, product.price, product.stock, product.createdAt])
  res.status(201).json(product)
})

app.patch('/api/admin/orders/:id/status', requireAdmin, async (req, res) => {
  const order = memory.orders.find((item) => item.id === req.params.id)
  if (order) order.deliveryStatus = req.body.deliveryStatus
  await appendSheetRow('DeliveryUpdates', [req.params.id, req.body.deliveryStatus, new Date().toISOString()])
  res.json({ orderId: req.params.id, deliveryStatus: req.body.deliveryStatus })
})

app.get('/api/health', (req, res) => res.json({ ok: true, service: 'handcraft-commerce-api' }))

const port = process.env.PORT || 8080
app.listen(port, () => console.log(`HandCraft API running on :${port}`))
