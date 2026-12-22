"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { DownloadGate } from "@/components/site/download-gate";

function usd(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

interface Props {
  compact?: boolean;
}

export function MissedBookingCalculator({ compact = false }: Props) {
  const [missedCalls, setMissedCalls] = useState(30);
  const [bookingValue, setBookingValue] = useState(280);
  const [convRate, setConvRate] = useState(20);
  const [recoveryRate, setRecoveryRate] = useState(50);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const interacted = useRef(false);
  const [showBridge, setShowBridge] = useState(false);

  const monthly = missedCalls * bookingValue * (convRate / 100);
  const annual = monthly * 12;
  const recovered = monthly * (recoveryRate / 100);

  useEffect(() => {
    if (!interacted.current) { interacted.current = true; return; }
    setShowBridge(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      trackEvent("calculator_engagement", {
        missed_calls: missedCalls,
        booking_value: bookingValue,
        conv_rate: convRate,
        recovery_rate: recoveryRate,
        monthly_impact: Math.round(monthly),
      });
    }, 1500);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [missedCalls, bookingValue, convRate, recoveryRate, monthly]);

  return (
    <div className={compact ? "" : "mx-auto max-w-2xl"}>
      {/* Disclaimer */}
      <p className="mb-6 text-xs leading-relaxed text-ink-muted">
        Default values are illustrative assumptions, not hospitality industry benchmarks. Adjust all four sliders to match your property&rsquo;s own data.
      </p>

      {/* Inputs */}
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-ink">
              Eligible missed reservation inquiries per month
            </label>
            <span className="text-sm font-semibold text-ink">{missedCalls}</span>
          </div>
          <input
            type="range"
            min={0}
            max={300}
            aria-label="Eligible missed reservation inquiries per month"
            value={missedCalls}
            onChange={(e) => setMissedCalls(Number(e.target.value))}
            className="mt-2 w-full accent-[#C7A24A]"
          />
          <div className="mt-1 flex justify-between text-xs text-ink-muted">
            <span>0</span><span>300</span>
          </div>
          <p className="mt-1.5 text-xs text-ink-muted">Count booking inquiries that got no response or no help. Exclude spam and irrelevant calls, support calls about existing reservations, duplicates, guests who went on to book, and non-reservation inquiries.</p>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-ink">
              Average gross booking value (USD)
            </label>
            <span className="text-sm font-semibold text-ink">{usd(bookingValue)}</span>
          </div>
          <input
            type="range"
            min={50}
            max={2000}
            step={10}
            aria-label="Average gross booking value in US dollars"
            value={bookingValue}
            onChange={(e) => setBookingValue(Number(e.target.value))}
            className="mt-2 w-full accent-[#C7A24A]"
          />
          <div className="mt-1 flex justify-between text-xs text-ink-muted">
            <span>$50</span><span>$2,000</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-ink">
              Inquiry-to-booking conversion rate
            </label>
            <span className="text-sm font-semibold text-ink">{convRate}%</span>
          </div>
          <p className="mt-0.5 text-xs text-ink-muted">
            What percentage of answered reservation inquiries result in a booking? Use your measured rate. If unavailable, 20% is an illustrative planning assumption.
          </p>
          <input
            type="range"
            min={0}
            max={100}
            aria-label="Inquiry-to-booking conversion rate"
            value={convRate}
            onChange={(e) => setConvRate(Number(e.target.value))}
            className="mt-2 w-full accent-[#C7A24A]"
          />
          <div className="mt-1 flex justify-between text-xs text-ink-muted">
            <span>0%</span><span>100%</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-ink">
              Assumed opportunity recovery rate
            </label>
            <span className="text-sm font-semibold text-ink">{recoveryRate}%</span>
          </div>
          <p className="mt-0.5 text-xs text-ink-muted">
            The share of that opportunity you assume could be recovered by answering these inquiries. 50% is an illustrative assumption, not a benchmark.
          </p>
          <input
            type="range"
            min={0}
            max={100}
            aria-label="Assumed opportunity recovery rate"
            value={recoveryRate}
            onChange={(e) => setRecoveryRate(Number(e.target.value))}
            className="mt-2 w-full accent-[#C7A24A]"
          />
          <div className="mt-1 flex justify-between text-xs text-ink-muted">
            <span>0%</span><span>100%</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 rounded-lg border border-line bg-surface p-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Estimated Revenue Opportunity
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-line bg-paper p-5">
            <p className="text-2xl font-medium text-ink">{usd(monthly)}</p>
            <p className="mt-1 text-xs text-ink-muted">Estimated monthly booking revenue opportunity</p>
          </div>
          <div className="rounded-lg border border-line bg-paper p-5">
            <p className="text-2xl font-medium text-ink">{usd(annual)}</p>
            <p className="mt-1 text-xs text-ink-muted">Estimated annualized booking revenue opportunity (assumes every month is the same)</p>
          </div>
          <div className="rounded-lg border-2 border-gold bg-paper p-5">
            <p className="text-2xl font-medium text-gold-dark">{usd(recovered)}</p>
            <p className="mt-1 text-xs text-ink-muted">Estimated recoverable booking revenue per month, at {recoveryRate}% (assumption)</p>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">
          These calculations are illustrative estimates based on the assumptions entered. Actual booking conversion and revenue recovery depend on availability, pricing, guest demand and operational performance. The results do not represent guaranteed additional revenue or profit.
        </p>
      </div>

      {/* Gap Assessment bridge — appears after first slider interaction */}
      {!compact && showBridge && (
        <div className="mt-6 rounded-lg border border-gold/40 bg-gold/5 px-6 py-5">
          <p className="text-sm font-medium text-ink">Now see which hours are unprotected.</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">
            The calculator estimates the revenue opportunity. The Coverage Gap Assessment shows exactly where the gaps are: overnight, peak periods, OTA channels, and escalation blind spots.
          </p>
          <div className="mt-4">
            <DownloadGate
              asset="coverage-gap-assessment"
              pdfHref="/downloads/coverage-gap-assessment.pdf"
              ctaLabel="Download Coverage Gap Assessment"
            />
          </div>
        </div>
      )}

      {!compact && (
        <div className="mt-6 space-y-3 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink/90"
          >
            Get a quote based on your property
          </Link>
        </div>
      )}
    </div>
  );
}
