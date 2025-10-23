import { NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/server/auth'
import { prisma } from '@nsm/db'
import { applyPlanDefaults } from '@/server/plan'

export async function POST() {
  const session = await getServerSession(authOptions)
  const role = (session as any)?.user?.role
  if (!session || role !== 'admin') {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  }
  const accounts = await prisma.account.findMany({ select: { id: true, plan: true } })
  for (const acc of accounts) {
    const d = applyPlanDefaults(acc.plan as any)
    await prisma.account.update({ where: { id: acc.id }, data: { maxSites: d.maxSites, checksPerDay: d.checksPerDay, retentionDays: d.retentionDays, seatsMax: d.seatsMax } })
  }
  return NextResponse.json({ ok: true, updated: accounts.length })
}

