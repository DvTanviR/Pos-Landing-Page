import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Cometra's refund policy for subscription fees — what is non-refundable, how cancellation works, and how billing errors are handled.",
};

export default function RefundPolicy() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="mb-8 text-4xl font-bold">Refund Policy</h1>
        <p className="mb-4 text-sm text-muted-foreground">Last updated: 12 December 2026</p>

        <div className="space-y-8 text-foreground">
          <section>
            <div className="rounded-lg border-l-4 border-primary bg-muted p-6">
              <p className="font-semibold">
                Subscription fees are generally non-refundable once a paid period has started.
                You can cancel at any time to stop future renewals, and you keep access until the
                end of the period you have already paid for. Billing mistakes are corrected —
                see section 4.
              </p>
            </div>
          </section>

          {/* 1. Scope */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">1. What this policy covers</h2>
            <p>
              This policy covers fees paid to Cometra for a Cometra subscription only — currently
              the Monthly plan (500 BDT per month) and the Yearly plan (5,000 BDT per year, paid in
              advance), as shown on our pricing page when you buy or renew. It does not cover:
            </p>
            <ul className="mt-4 list-inside list-disc space-y-2 pl-4">
              <li>Goods or services your shop sells to your own customers — refunds for those are set by your shop&rsquo;s own policy</li>
              <li>Charges from payment providers, delivery partners, domain providers, or other third-party services you connect</li>
            </ul>
          </section>

          {/* 2. Non-refundable fees */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">2. Fees for a paid period are non-refundable</h2>
            <div className="space-y-4">
              <p>
                Your subscription activates immediately on payment, and we incur hosting and
                operating costs from that point. For that reason, fees for a period that has already
                started are not refundable and are not credited back pro-rata. This applies to both
                plans, including the full yearly fee once a yearly period has started.
              </p>
              <p className="mb-2">Changing your mind does not create a refund. In particular, we do not refund subscription fees because:</p>
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li>You did not use some or all of the service during the period</li>
                <li>You close your shop, delete products, or stop selling</li>
                <li>You subscribed by mistake and used the activated account</li>
                <li>You switch to a different provider or solution</li>
              </ul>
              <p>
                Cometra does not offer a free trial or money-back guarantee unless one is stated on
                the pricing page at the time you buy. If you are unsure whether Cometra fits your
                shop, ask our support team at{" "}
                <a href="mailto:support@cometra.cloud" className="underline">support@cometra.cloud</a> before subscribing.
              </p>
            </div>
          </section>

          {/* 3. Cancellation */}
          <section id="cancellation">
            <h2 className="mb-4 text-2xl font-semibold">3. Cancelling your subscription</h2>
            <div className="space-y-4">
              <p>
                You can cancel at any time from your account billing settings, or by contacting
                support. Cancelling stops future renewals only:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li>Your plan stays active, with full access, until the end of the period you have already paid for.</li>
                <li>No refund is issued for the remainder of that paid period.</li>
                <li>After the period ends, your store is no longer available to customers and becomes read-only. You can view and export your data for 30 days.</li>
                <li>After that 30-day window, we may delete your store data (see our{" "}
                  <Link href="/terms" className="text-green-700 font-medium hover:underline dark:text-green-400">
                    Terms of Service
                  </Link>
                  ).
                </li>
              </ul>
              <p>
                You can reactivate later by subscribing again at the then-current price. Earlier
                payments are not credited toward a new subscription.
              </p>
            </div>
          </section>

          {/* 4. Billing mistakes */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">4. Billing mistakes are corrected</h2>
            <div className="space-y-4">
              <p>
                The non-refundable rule never applies to our own billing errors. If we charge you
                incorrectly, we will fix it. This includes:
              </p>
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li>A duplicate charge for the same period</li>
                <li>A charge after you cancelled before the renewal date</li>
                <li>A charge for the wrong amount or the wrong plan</li>
                <li>A charge to an account you did not authorise</li>
              </ul>
              <p>
                For a confirmed billing mistake, the erroneous amount will be refunded to your
                original payment method, or credited to your account if you prefer. Please report
                billing mistakes as soon as you reasonably can — ideally within 30 days of seeing
                the charge — so we can verify it with the payment provider. Include your account
                email or phone number, the transaction date and amount, and a screenshot of the
                charge if you have one. Send it to{" "}
                <a href="mailto:support@cometra.cloud" className="underline">support@cometra.cloud</a>.
              </p>
            </div>
          </section>

          {/* 5. Service problems */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">5. Service problems and account credits</h2>
            <p>
              If a verified, extended outage or serious service degradation stops you from trading,
              we may grant an account credit or extend your subscription period, decided case by
              case. Credits and extensions are not cash refunds and cannot be exchanged for money.
              This section does not change the rule in section 2 for periods where the service was
              available to you.
            </p>
          </section>

          {/* 6. Failed payments */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">6. Failed payments</h2>
            <p>
              If a renewal or subscription payment fails, we will notify you and retry collection.
              Access may be paused until payment succeeds. Fees for a period you have already used
              remain due even if collection fails, and a paused subscription can be reactivated by
              paying the current plan price.
            </p>
          </section>

          {/* 7. Chargebacks */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">7. Chargebacks and payment disputes</h2>
            <p>
              Please contact us first about any charge you do not recognise — most billing mistakes
              (section 4) are fixed fastest that way. If you dispute a correct charge through your
              bank or payment provider instead, we may pause the account while the dispute is
              investigated, and we may terminate accounts involved in fraudulent chargebacks and
              recover lawful processing costs. Charges handled by a payment provider are ultimately
              governed by that provider&rsquo;s dispute process.
            </p>
          </section>

          {/* 8. Changes and contact */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">8. Changes to this policy and contact</h2>
            <div className="space-y-4">
              <p>
                We may update this Refund Policy from time to time. The current version always lives
                on this page with its &ldquo;Last updated&rdquo; date. Material changes will be
                notified in advance where practicable and apply to future paid periods; they do not
                retroactively reopen periods already paid under earlier terms, except where the law
                requires otherwise.
              </p>
              <p>Questions about a charge, or anything in this policy? Contact us at:</p>
              <div className="space-y-2 rounded-lg bg-muted p-6">
                <p><strong>Cometra Support Team</strong></p>
                <p>Email: <a href="mailto:support@cometra.cloud" className="underline">support@cometra.cloud</a></p>
                <p>Website: cometra.cloud</p>
                <p className="mt-4 text-sm">
                  Please include your account email or phone number and a clear description of the
                  issue so we can help promptly.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">Summary</h2>
            <div className="rounded-lg bg-muted p-6">
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li><strong>Paid subscription periods are non-refundable</strong> — including the full yearly fee once a year has started, with no pro-rata credit</li>
                <li><strong>Cancel anytime</strong> to stop future renewals; access continues until the paid period ends, then a 30-day read-only export window follows</li>
                <li><strong>Billing mistakes are fixed</strong> — duplicate, wrong-amount, post-cancellation, or unauthorised charges are refunded or credited</li>
                <li><strong>Extended outages may earn account credits</strong> at our discretion — credits are not cash</li>
                <li><strong>Contact us first</strong> about disputed charges before starting a chargeback</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
