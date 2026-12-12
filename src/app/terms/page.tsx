import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of Cometra — POS billing, online store, stock and accounts for your shop.",
};

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="mb-8 text-4xl font-bold">Terms of Service</h1>
        <p className="mb-4 text-sm text-muted-foreground">Last updated: 12 December 2026</p>

        <div className="space-y-8 text-foreground">
          <section>
            <p className="mb-4">
              Welcome to Cometra. These Terms of Service (&ldquo;Terms&rdquo;) are an agreement
              between you (the shop owner or business using Cometra) and Cometra. They govern
              your use of cometra.cloud, the Cometra app, and every feature we provide.
            </p>
            <p>
              By creating an account or using Cometra, you agree to these Terms. Please also
              read our{" "}
              <Link href="/privacy" className="text-green-700 font-medium hover:underline dark:text-green-400">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/refund" className="text-green-700 font-medium hover:underline dark:text-green-400">
                Refund Policy
              </Link>
              . If you do not agree to these Terms, please do not use Cometra.
            </p>
          </section>

          {/* 1. The service */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">1. The service</h2>
            <div className="space-y-4">
              <p>
                Cometra runs your shop in one app: POS billing at the counter, your own online
                store using the same stock, inventory, sales, expenses, customer dues and profit
                tracking, staff logins for your team, and tools to connect payment and delivery
                services. The exact features available to you may depend on your plan and settings.
              </p>
              <p>
                We may add, change, or remove features as the service develops. Where a change
                materially reduces a feature you rely on, we will try to give reasonable notice
                first (see section 10).
              </p>
            </div>
          </section>

          {/* 2. Your account */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">2. Your account</h2>
            <div className="space-y-4">
              <p>
                You must be authorised to act for the shop you register, and you must give accurate
                information when you sign up and keep it up to date.
              </p>
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li>You are responsible for your login details and for all activity under your account, including activity by staff you invite.</li>
                <li>Keep passwords secret, give each staff member only the access they need, and tell us right away if you suspect unauthorised access.</li>
                <li>As the account owner, you control which staff can access your shop data and settings.</li>
              </ul>
            </div>
          </section>

          {/* 3. Plans, billing and cancellation */}
          <section id="billing">
            <h2 className="mb-4 text-2xl font-semibold">3. Plans, billing and cancellation</h2>
            <div className="space-y-4">
              <div>
                <h3 className="mb-2 font-semibold">3.1 Plans and prices</h3>
                <p className="mb-2">
                  Cometra is a paid subscription service. At the time of writing, the plans shown
                  on our pricing page are:
                </p>
                <ul className="list-inside list-disc space-y-2 pl-4">
                  <li>Monthly: 500 BDT per month</li>
                  <li>Yearly: 5,000 BDT per year, paid in advance for the full year</li>
                </ul>
                <p className="mt-2">
                  Your plan price is the price shown when you buy or renew. Unlimited products and
                  orders are included in these plans.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">3.2 Renewal and payment</h3>
                <p>
                  Subscriptions renew automatically for the same period (monthly or yearly) at the
                  then-current price until you cancel before the renewal date. When you subscribe,
                  you authorise us and our payment provider to charge your chosen payment method.
                  If a payment fails, we will try to notify you and retry collection. Access may be
                  paused until payment succeeds, and fees for a period already used remain due.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">3.3 Price changes</h3>
                <p>
                  We will give at least 30 days&rsquo; notice before a price change takes effect
                  for your renewals. Continuing to use Cometra after a notified price change takes
                  effect means you accept the new price for future periods.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">3.4 Cancellation</h3>
                <p>
                  You can cancel at any time from your account billing settings, or by contacting
                  support. Cancellation stops future renewals. You keep full access until the end
                  of the period you have already paid for. Subscription fees for that paid period
                  are generally non-refundable — see our{" "}
                  <Link href="/refund" className="text-green-700 font-medium hover:underline dark:text-green-400">
                    Refund Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* 4. Acceptable use */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">4. Acceptable use</h2>
            <div className="space-y-4">
              <p>
                Cometra is for running a lawful shop business. You must comply with the laws that
                apply to your shop, including tax, trade licence, consumer protection, and
                advertising rules for the products you sell.
              </p>
              <p className="mb-2">You must not:</p>
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li>Sell counterfeit, stolen, illegal, or prohibited products, or run a deceptive or fraudulent store</li>
                <li>Use Cometra for spam, phishing, harassment, or any other illegal activity</li>
                <li>Try to gain unauthorised access to Cometra, another shop&rsquo;s account, or any system behind the service</li>
                <li>Upload malware or harmful code, scrape the service, or copy, reverse-engineer, resell, or rent access to Cometra except as allowed by law</li>
                <li>Misuse payment or delivery integrations, for example by submitting false order or payment information</li>
              </ul>
            </div>
          </section>

          {/* 5. Your content and your customers */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">5. Your content and your customers</h2>
            <div className="space-y-4">
              <p>
                You own the content and data you add to Cometra — your products, prices, photos,
                descriptions, invoices, sales records, and customer information. You are responsible
                for its accuracy and legality, and for having the right to use it.
              </p>
              <p>
                You give Cometra a licence to host, store, process, and display your content only
                as needed to run your shop and online store, provide support, and keep the service
                secure.
              </p>
              <p>
                Cometra is a tool for your business. Your agreements with your own customers —
                including the prices you charge, deliveries you promise, and any returns or refunds
                you offer for goods you sell — are between you and your customers. Our Refund
                Policy covers only Cometra subscription fees.
              </p>
            </div>
          </section>

          {/* 6. Third-party services */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">6. Payments, delivery and other third-party services</h2>
            <div className="space-y-4">
              <p>
                If you connect services such as payment methods (for example bKash, Nagad, or card),
                delivery partners (for example Pathao, Paperfly, or eCourier), or your own domain,
                those services are provided by their own companies under their own terms. Information
                is shared with a provider only as needed for the service you choose to use — see our{" "}
                <Link href="/privacy" className="text-green-700 font-medium hover:underline dark:text-green-400">
                  Privacy Policy
                </Link>
                .
              </p>
              <p>
                We are not responsible for a third party&rsquo;s availability, prices, handling of
                your data, payment processing, or deliveries. A connected service may change or stop
                being available at any time.
              </p>
            </div>
          </section>

          {/* 7. Intellectual property */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">7. Intellectual property</h2>
            <p>
              The Cometra software, design, brand, and platform content are ours and protected by
              intellectual property law. While your subscription is active, we grant you a limited,
              non-exclusive, non-transferable licence to use Cometra for your own shop business.
              This licence does not allow you to sublicense, resell, or transfer access to others,
              or to copy the service except as these Terms allow.
            </p>
          </section>

          {/* 8. Data and ending your account */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">8. Your data and ending your account</h2>
            <div className="space-y-4">
              <p>
                Keep your own copies of records you must retain, such as invoices and accounts.
                Where Cometra provides export tools, you may use them to download your shop data
                while your account is active.
              </p>
              <p>
                When a paid period ends after cancellation, your store becomes read-only: your
                shop is no longer available to customers, but you can still view and export your
                data for 30 days. After that window we may delete your store data. Some billing or
                transaction records may be kept longer where the law requires it or where we need
                them to resolve disputes — see the Privacy Policy for details.
              </p>
              <p>
                We may suspend or terminate an account that breaks these Terms, does not pay fees
                due, harms other users, or must be stopped for legal or security reasons. Where
                practicable we will tell you first, except in urgent cases involving fraud, security,
                or legal requirements.
              </p>
            </div>
          </section>

          {/* 9. Availability and liability */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">9. Service availability and liability</h2>
            <div className="space-y-4">
              <p>
                We work to keep Cometra running, but the service is provided &ldquo;as is&rdquo; and
                &ldquo;as available&rdquo;. We do not guarantee that it will always be uninterrupted
                or error-free, fit every business need, or increase your sales.
              </p>
              <p>
                To the maximum extent allowed by law, Cometra is not liable for indirect or
                consequential loss, including lost profit or lost data, arising from use of the
                service. Our total liability for any claim is limited to the subscription fees you
                paid to Cometra in the 12 months before the claim. Nothing in these Terms limits
                liability that cannot be limited under Bangladeshi law.
              </p>
            </div>
          </section>

          {/* 10. Changes, law and contact */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">10. Changes, governing law and contact</h2>
            <div className="space-y-4">
              <div>
                <h3 className="mb-2 font-semibold">10.1 Changes to these Terms</h3>
                <p>
                  We may update these Terms from time to time. The current version always lives on
                  this page with its &ldquo;Last updated&rdquo; date. For material changes we will
                  try to notify you by email, in the app, or on this website. Continuing to use
                  Cometra after updated Terms take effect means you accept them.
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-semibold">10.2 Governing law and disputes</h3>
                <p>
                  These Terms are governed by the laws of Bangladesh. If you have a dispute with us,
                  please contact support first so we can try to resolve it in good faith. Any court
                  proceedings will be brought in the courts of Bangladesh. If any part of these
                  Terms is found unenforceable, the rest of the Terms still apply.
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-semibold">10.3 Contact us</h3>
                <p className="mb-4">Questions about these Terms? Contact us at:</p>
                <div className="space-y-2 rounded-lg bg-muted p-6">
                  <p><strong>Cometra Support Team</strong></p>
                  <p>Email: <a href="mailto:support@cometra.cloud" className="underline">support@cometra.cloud</a></p>
                  <p>Website: cometra.cloud</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
