import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface Feature {
    label: string
    image: string
    imageAlt: string
    width: number
    height: number
}

const features: Feature[] = [
    {
        label: 'Counter POS',
        image: '/images/features/counter-pos.webp',
        imageAlt: 'Shopkeeper billing at a POS counter with a scanner and card machine',
        width: 1000,
        height: 705,
    },
    {
        label: 'Barcode Scan',
        image: '/images/features/barcode-scan.webp',
        imageAlt: 'Shopkeeper scanning a barcode on a parcel with a handheld scanner',
        width: 1000,
        height: 705,
    },
    {
        label: 'Online Store',
        image: '/images/features/online-store.webp',
        imageAlt: 'Shopkeeper with a phone next to an online store window',
        width: 810,
        height: 1000,
    },
    {
        label: 'Stock Control',
        image: '/images/features/stock-control.webp',
        imageAlt: 'Shopkeeper checking stock shelves with a tablet',
        width: 1000,
        height: 908,
    },
    {
        label: 'Payments',
        image: '/images/features/payments.webp',
        imageAlt: 'Shopkeeper holding a card payment terminal at the counter',
        width: 1000,
        height: 705,
    },
    {
        label: 'Customer Due',
        image: '/images/features/customer-due.webp',
        imageAlt: 'Shopkeeper checking a customer’s due balance on a phone',
        width: 797,
        height: 1000,
    },
    {
        label: 'Delivery',
        image: '/images/features/delivery.webp',
        imageAlt: 'Delivery rider holding a parcel next to a scooter',
        width: 865,
        height: 1000,
    },
    {
        label: 'Daily Reports',
        image: '/images/features/daily-reports.webp',
        imageAlt: 'Shopkeeper viewing a daily sales report chart',
        width: 785,
        height: 1000,
    },
]

export function Features() {
    return (
        <section className="bg-zinc-50 py-12 md:py-16 dark:bg-transparent">
            <div className="mx-auto max-w-6xl px-6">
                <FeatureCard className="p-6 sm:p-10">
                    <p className="mx-auto mb-10 mt-4 max-w-md text-balance text-center text-2xl font-semibold">Everything a local shop needs</p>

                    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
                        {features.map((feature) => (
                            <div
                                key={feature.label}
                                className="relative flex flex-col overflow-hidden rounded-2xl border border-zinc-300/60 bg-gradient-to-b from-green-200/50 via-green-50 to-white p-4 dark:border-border dark:from-white/10 dark:via-white/5 dark:to-transparent sm:p-5">
                                {/* Liquid gloss across the full card top: bright shine fading flat towards the bottom */}
                                <span
                                    aria-hidden
                                    className="pointer-events-none absolute -top-20 left-1/2 h-36 w-[130%] -translate-x-1/2 rounded-[100%] bg-white/80 blur-2xl dark:bg-white/10"
                                />
                                <span
                                    aria-hidden
                                    className="pointer-events-none absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-white/95 via-white/50 to-transparent dark:from-white/20 dark:via-white/5"
                                />
                                <span
                                    aria-hidden
                                    className="pointer-events-none absolute -top-6 left-1/4 h-24 w-2/3 -rotate-12 rounded-full bg-white/60 blur-xl dark:bg-white/10"
                                />
                                <span
                                    aria-hidden
                                    className="pointer-events-none absolute inset-x-8 top-2.5 h-8 rounded-full bg-white/90 blur-lg dark:bg-white/15"
                                />
                                <span
                                    aria-hidden
                                    className="pointer-events-none absolute inset-x-4 top-0 h-px bg-white/90 dark:bg-white/25"
                                />
                                <div className="relative z-10 flex flex-1 flex-col">
                                    <div className="flex h-36 w-full sm:h-44">
                                        <img
                                            src={feature.image}
                                            alt={feature.imageAlt}
                                            width={feature.width}
                                            height={feature.height}
                                            loading="lazy"
                                            className="mx-auto mt-auto max-h-full w-auto max-w-full object-contain"
                                        />
                                    </div>
                                    <h3 className="mt-4 text-center text-base font-semibold">{feature.label}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </FeatureCard>
            </div>
        </section>
    )
}

interface FeatureCardProps {
    children: ReactNode
    className?: string
}

const FeatureCard = ({ children, className }: FeatureCardProps) => (
    <Card className={cn('group relative rounded-none shadow-none', className)}>
        <CardDecorator />
        {children}
    </Card>
)

const CardDecorator = () => (
    <>
        <span className="border-primary absolute -left-px -top-px block size-2 border-l-2 border-t-2"></span>
        <span className="border-primary absolute -right-px -top-px block size-2 border-r-2 border-t-2"></span>
        <span className="border-primary absolute -bottom-px -left-px block size-2 border-b-2 border-l-2"></span>
        <span className="border-primary absolute -bottom-px -right-px block size-2 border-b-2 border-r-2"></span>
    </>
)
