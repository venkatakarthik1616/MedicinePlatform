"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, FlaskConical, HeartPulse } from "lucide-react";
import Link from "next/link";
import { mockLabTests } from "@/data/healthcare-services";
import { useAuth } from "@/auth/auth-context";
import { useHealthcareBooking, type LabBookingHistory } from "@/services/booking-context";

function formatBookingDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleDateString();
}

export default function OverviewPage() {
  const { user } = useAuth();
  const { getRecentLabBookings, getRecentLabTestIds } = useHealthcareBooking();
  const [recentBookings, setRecentBookings] = useState<LabBookingHistory[]>([]);
  const [recentTestIds, setRecentTestIds] = useState<string[]>([]);

  useEffect(() => {
    if (!user) {
      setRecentBookings([]);
      setRecentTestIds([]);
      return;
    }
    setRecentBookings(getRecentLabBookings().slice(0, 10));
    setRecentTestIds(getRecentLabTestIds().slice(0, 5));
  }, [getRecentLabBookings, getRecentLabTestIds, user]);

  const recentlyViewedTests = recentTestIds
    .map((testId) => mockLabTests.find((test) => test.id === testId))
    .filter((test) => test !== undefined);

  return (
    <div>
      <div className="mb-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-goldSoft px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold"><span className="size-1.5 rounded-full bg-coral" />Your workspace</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">Overview</h1>
        <p className="mt-2 max-w-2xl leading-6 text-slate-600">Explore available lab services and view your account details.</p>
      </div>
      <section className="overflow-hidden rounded-3xl border border-sky/20 bg-white shadow-soft">
        <div className="border-b border-line bg-gradient-to-r from-mint via-white to-skySoft/50 px-6 py-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky">Workspace status</p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">A healthy start</h2>
        </div>
        <div className="grid gap-6 bg-gradient-to-br from-skySoft via-mint to-violetSoft px-6 py-7 sm:grid-cols-[auto_1fr] sm:px-8 sm:py-8">
          <span className="grid size-12 place-items-center rounded-2xl bg-coral text-white shadow-md"><HeartPulse size={24} /></span>
          <div>
            <p className="font-semibold text-ink">Your care workspace is ready</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Browse home collection lab tests and review your account information.</p>
            <Link href="/lab-tests" className="group mt-6 inline-flex items-center gap-3 rounded-2xl border border-sky/20 bg-white/90 p-4 shadow-sm transition hover:border-sky/40 hover:bg-white">
              <span className="grid size-10 place-items-center rounded-xl bg-skySoft text-sky"><FlaskConical size={19} /></span>
              <span><span className="block text-sm font-bold text-ink">Lab tests</span><span className="block text-xs text-slate-500">View sample collections</span></span>
              <ArrowRight size={16} className="text-brand" />
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-gold/20 bg-gradient-to-br from-white to-goldSoft/70 p-5 shadow-soft">
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink"><CalendarDays size={19} className="text-gold" />Previously booked tests</h2>
          {recentBookings.length ? <ul className="mt-4 divide-y divide-line">
            {recentBookings.map((booking) => {
              const test = mockLabTests.find((entry) => entry.id === booking.testId);
              return <li key={booking.id} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <Link href={`/lab-tests/${booking.testId}`} className="font-semibold text-ink hover:text-brand">{test?.name ?? booking.testId}</Link>
                  <p className="mt-1 truncate text-xs text-slate-500">Booking reference: {booking.id}</p>
                </div>
                <time className="shrink-0 rounded-full bg-goldSoft px-2.5 py-1 text-xs font-semibold text-gold" dateTime={booking.bookedAt}>{formatBookingDate(booking.bookedAt)}</time>
              </li>;
            })}
          </ul> : <p className="mt-3 text-sm text-slate-500">No recent bookings yet.</p>}
        </section>

        <section className="rounded-2xl border border-violet/20 bg-gradient-to-br from-white to-violetSoft p-5 shadow-soft">
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink"><FlaskConical size={19} className="text-violet" />Recently viewed tests</h2>
          {recentlyViewedTests.length ? <ul className="mt-4 divide-y divide-line">
            {recentlyViewedTests.map((test) => <li key={test.id} className="py-3 first:pt-0 last:pb-0">
              <Link href={`/lab-tests/${test.id}`} className="flex items-center justify-between gap-3 font-semibold text-ink hover:text-brand">
                <span>{test.name}<span className="mt-1 inline-flex rounded-full bg-violetSoft px-2 py-0.5 text-xs font-semibold text-violet">{test.category}</span></span>
                <ArrowRight size={16} className="shrink-0 text-coral" />
              </Link>
            </li>)}
          </ul> : <p className="mt-3 text-sm text-slate-500">Tests you view will appear here.</p>}
        </section>
      </div>
    </div>
  );
}
