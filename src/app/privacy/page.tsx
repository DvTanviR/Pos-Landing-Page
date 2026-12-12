import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Cometra collects, uses, shares, and protects personal information when you run your shop with us.",
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="mb-8 text-4xl font-bold">Privacy Policy</h1>
        <p className="mb-4 text-sm text-muted-foreground">Last updated: 12 December 2026</p>

        <div className="space-y-8 text-foreground">
          <section>
            <p className="mb-4">
              This Privacy Policy explains how Cometra (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles
              personal information when you visit cometra.cloud or use the Cometra app to run your
              shop. Please read it together with our{" "}
              <Link href="/terms" className="text-green-700 font-medium hover:underline dark:text-green-400">
                Terms of Service
              </Link>
              .
            </p>
            <p>
              One important distinction: when a customer buys from a shop that uses Cometra, that
              shop decides how it uses the customer&rsquo;s information for its own sales. Cometra
              processes that shop data to run the shop&rsquo;s store and records, as the shop
              instructs. If you are a customer of a shop, please contact the shop directly about
              your order information.
            </p>
          </section>

          {/* 1. Information we collect */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">1. Information we collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="mb-2 font-semibold">1.1 Information you give us</h3>
                <ul className="list-inside list-disc space-y-2 pl-4">
                  <li><strong>Account and shop information:</strong> your name, phone number, email address, shop name and address, and the accounts and roles you set up for yourself and your staff.</li>
                  <li><strong>Shop and sales information:</strong> the products, prices, photos, stock, invoices, expenses, dues, and other records you add, plus customer information entered for orders (such as a customer&rsquo;s name, phone number, and delivery address).</li>
                  <li><strong>Subscription billing information:</strong> your chosen plan, billing status, and transaction confirmations. Subscription payments are processed by payment providers; we do not store full card numbers.</li>
                  <li><strong>Messages to us:</strong> anything you send our support team by email, phone, or chat, including feedback and support requests.</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">1.2 Information collected automatically</h3>
                <ul className="list-inside list-disc space-y-2 pl-4">
                  <li><strong>Device and log information:</strong> device type, browser, operating system, IP address, pages visited, features used, and approximate times of use, including when you or your staff last signed in.</li>
                  <li><strong>Cookies and similar technology:</strong> small files and storage used to sign you in, remember preferences, keep the service secure, and understand usage. See section 6.</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">1.3 Information from services you connect</h3>
                <p>
                  If you connect a payment method, delivery partner, domain, or similar service,
                  we receive the information needed to operate that connection — for example a
                  payment confirmation, or an order and delivery status from a courier.
                </p>
              </div>
            </div>
          </section>

          {/* 2. How we use information */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">2. How we use your information</h2>
            <p className="mb-4">We use personal information to:</p>
            <ul className="list-inside list-disc space-y-2 pl-4">
              <li>Provide and run Cometra — your counter billing, online store, stock sync, accounts, and reports</li>
              <li>Process your subscription, renewals, and payments, and send billing notices</li>
              <li>Provide support and respond to your requests</li>
              <li>Send service messages about security, updates, and changes that affect your account</li>
              <li>Keep the service secure and prevent fraud, abuse, and unauthorised access</li>
              <li>Understand and improve how the service is used, including through aggregated analytics</li>
              <li>Comply with legal obligations and enforce our Terms of Service</li>
              <li>Send marketing only where you have agreed to it, with a way to opt out</li>
            </ul>
          </section>

          {/* 3. Sharing */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">3. Who we share information with</h2>
            <div className="space-y-4">
              <p>We share personal information only in these situations:</p>
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li><strong>Service providers you connect:</strong> payment providers and delivery partners receive the details needed for payments and deliveries you choose to make through them (for a delivery, typically the customer&rsquo;s name, phone, address, and order details).</li>
                <li><strong>People in your shop:</strong> staff accounts you create can see the shop information their roles allow, as you configure them.</li>
                <li><strong>Service providers we use:</strong> hosting, email, analytics, security, and support tools that process information only on our instructions to run Cometra.</li>
                <li><strong>Legal and safety:</strong> government requests, court orders, or lawful demands, and where needed to protect the rights, safety, or property of Cometra, shops, or customers, or to prevent fraud.</li>
                <li><strong>Business changes:</strong> if Cometra is merged, acquired, or sells assets, account information may transfer as part of that transaction.</li>
              </ul>
              <p>
                We do not sell personal information, and we do not share it with other parties for
                their own independent marketing.
              </p>
            </div>
          </section>

          {/* 4. Security */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">4. How we protect information</h2>
            <div className="space-y-4">
              <p>
                We use reasonable measures suited to a service of this kind: encrypted connections
                (TLS) for data in transit, securely hashed passwords, role-based access controls
                inside shops, restricted staff access to systems, backups, and monitoring for abuse.
              </p>
              <p>
                No system is completely secure, and we cannot guarantee absolute security. You can
                help protect your shop by using a strong, unique password, logging out on shared
                devices, and giving staff only the access they need.
              </p>
            </div>
          </section>

          {/* 5. Retention */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">5. How long we keep information</h2>
            <p>
              We keep account and shop information while your account is active. After a
              subscription ends, you have a 30-day window to view and export your data (see our{" "}
              <Link href="/terms" className="text-green-700 font-medium hover:underline dark:text-green-400">
                Terms of Service
              </Link>
              ), after which we may delete shop data. When you ask us to delete your account, we
              delete or anonymise the associated personal information within 30 days, except records
              we must keep longer — such as billing and transaction records needed for tax, legal,
              or dispute purposes — and backup copies, which are overwritten in the normal backup
              cycle.
            </p>
          </section>

          {/* 6. Cookies */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">6. Cookies</h2>
            <p>
              We use essential cookies and similar storage to sign you in, keep your session secure,
              and remember settings. We also use Google Analytics to understand, in aggregate, how
              cometra.cloud is visited and used. You can control or block cookies in your browser
              settings, though blocking essential cookies may prevent sign-in and other features
              from working.
            </p>
          </section>

          {/* 7. Your rights and choices */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">7. Your rights and choices</h2>
            <ul className="list-inside list-disc space-y-2 pl-4">
              <li><strong>Access and correction:</strong> you can view and update your account and shop information in the app, or ask us to correct it.</li>
              <li><strong>Export:</strong> you can download your shop data while your account is active and during the 30-day window after your subscription ends.</li>
              <li><strong>Deletion:</strong> you can ask us to delete your account and associated personal information, subject to the retention exceptions in section 5.</li>
              <li><strong>Marketing opt-out:</strong> you can opt out of marketing messages at any time. Service messages about billing, security, and your account will still be sent while your account is active.</li>
              <li><strong>Cookies:</strong> you can control cookies through your browser settings (see section 6).</li>
            </ul>
            <p className="mt-4">
              To make any of these requests, contact <a href="mailto:support@cometra.cloud" className="underline">support@cometra.cloud</a> from
              your account email or phone number. We will verify your identity and respond within a
              reasonable time. Where Bangladeshi law gives you additional rights over your personal
              information, we will honour them.
            </p>
          </section>

          {/* 8. Transfers, children, third parties */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">8. Transfers, children, and other websites</h2>
            <div className="space-y-4">
              <p>
                <strong>International processing.</strong> Some of our service providers may process
                information outside Bangladesh. Where that happens, information is shared only as
                needed for the service, under the arrangements described in section 3.
              </p>
              <p>
                <strong>Children.</strong> Cometra accounts are for adults acting on behalf of a
                business. The service is not directed at children under 13, and we do not knowingly
                collect their personal information. If you believe a child under 13 has given us
                personal information, contact us and we will delete it.
              </p>
              <p>
                <strong>Third-party websites and services.</strong> Shops may link to other websites,
                and connected payment, delivery, or domain services have their own privacy policies.
                We are not responsible for how those parties handle information, so please review
                their policies before sharing information with them.
              </p>
            </div>
          </section>

          {/* 9. Changes and contact */}
          <section>
            <h2 className="mb-4 text-2xl font-semibold">9. Changes to this policy and contact</h2>
            <div className="space-y-4">
              <p>
                We may update this Privacy Policy when our practices change. The current version
                always lives on this page with its &ldquo;Last updated&rdquo; date. For material
                changes we will try to notify you by email, in the app, or on this website.
                Continuing to use Cometra after an updated policy takes effect means you accept it.
              </p>
              <p>Questions about this Privacy Policy? Contact us at:</p>
              <div className="space-y-2 rounded-lg bg-muted p-6">
                <p><strong>Cometra Support Team</strong></p>
                <p>Email: <a href="mailto:support@cometra.cloud" className="underline">support@cometra.cloud</a></p>
                <p>Website: cometra.cloud</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
