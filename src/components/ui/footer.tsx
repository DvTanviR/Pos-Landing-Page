import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-12">
        <Link href="/" aria-label="Cometra home" className="mb-8 flex">
          <img src="/images/logo.png" alt="Cometra" width={1595} height={338} className="h-12 w-auto lg:h-14" />
        </Link>

        {/* Bottom Section */}
        <div className="mt- flex flex-col items-center justify-between gap-4  md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Cometra · cometra.cloud. All rights reserved.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
             <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
                <Link href="/refund" className="text-muted-foreground hover:text-foreground transition-colors">
                  Refund Policy
                </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}