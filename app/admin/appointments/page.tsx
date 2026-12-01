import { getAdminAppointments, summariseCompletedAppointments } from '@/lib/data/admin-records'
import { formatDate, formatPrice, formatDuration } from '@/lib/format'
import { AppointmentStatusControl } from '@/components/admin/status-control'
import { MarkAppointmentPaid } from '@/components/admin/mark-appointment-paid'
import { RefundControl } from '@/components/admin/refund-control'

export const metadata = { title: 'Appointments · Luché Studio Admin' }
function money(value: unknown) { return formatPrice(Math.round(Number(value ?? 0) * 100)) }

export default async function AdminAppointmentsPage() {
  const appointments = await getAdminAppointments()
  const completed = summariseCompletedAppointments(appointments)
  return <div className="mx-auto max-w-5xl space-y-8">
    <div><h1 className="font-serif text-3xl text-foreground">Appointments</h1><p className="mt-1 text-sm text-muted-foreground">{appointments.length} recent booking{appointments.length === 1 ? '' : 's'} · confirm requests with customers on WhatsApp.</p></div>
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 rounded-xl border border-border bg-card p-5 sm:p-6"><div><p className="text-sm text-muted-foreground">Earned from completed appointments</p><p className="mt-1 break-words font-serif text-3xl lining-nums text-foreground sm:text-4xl">{formatPrice(completed.totalCents)}</p></div><p className="text-sm text-muted-foreground">{completed.count} completed · based on each service&apos;s listed price</p></div>
    {appointments.length === 0 ? <p className="rounded-xl border border-border p-6 text-sm text-muted-foreground">No appointments found, or the backend could not be reached.</p> : <div className="space-y-4">{appointments.map((appointment: any) => <article key={appointment.id} className="rounded-xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex flex-wrap items-center gap-2"><h2 className="font-medium text-foreground">{appointment.customer_name}</h2><span className="text-xs text-muted-foreground">{appointment.id}</span></div><p className="text-xs text-muted-foreground">{appointment.email} · {appointment.phone}</p><p className="mt-1 text-xs capitalize text-muted-foreground">Payment: {String(appointment.payment_status).replaceAll('_', ' ')} · Paid {money(appointment.amount_paid)}{Number(appointment.amount_refunded) > 0 ? ` · Refunded ${money(appointment.amount_refunded)}` : ''}</p></div><div className="flex flex-wrap items-center gap-2"><MarkAppointmentPaid id={appointment.id} paymentStatus={appointment.payment_status} />{['paid', 'partially_refunded'].includes(appointment.payment_status) && <RefundControl id={appointment.id} kind="appointment" />}<AppointmentStatusControl id={appointment.id} status={appointment.status} /></div></div>
      <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4 text-sm"><div><span className="text-xs uppercase tracking-wide-sm text-muted-foreground">Service</span><p className="text-foreground">{appointment.service_name} · {money(appointment.service_price)}</p></div><div><span className="text-xs uppercase tracking-wide-sm text-muted-foreground">Date &amp; time</span><p className="text-foreground">{formatDate(appointment.appointment_date)} at {appointment.appointment_time}</p></div><div><span className="text-xs uppercase tracking-wide-sm text-muted-foreground">Duration</span><p className="text-foreground">{formatDuration(appointment.duration_minutes)}</p></div></div>
      {appointment.notes ? <p className="mt-3 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">{appointment.notes}</p> : null}
    </article>)}</div>}
  </div>
}
