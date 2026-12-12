import { Card, CardHeader } from '@/components/ui/card'
import { UserPlus, Package, CheckCircle } from 'lucide-react'
import { ReactNode } from 'react'

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-12 md:py-16">
            <div className="@container mx-auto max-w-5xl px-6">
                <div className="text-center">
                    <h2 className="text-balance text-4xl font-semibold lg:text-5xl">Start in 3 Easy Steps</h2>
                </div>
                <div className="@min-4xl:max-w-full @min-4xl:grid-cols-3 mx-auto mt-8 grid max-w-sm gap-6 *:text-center md:mt-16">
                    <Card className="group relative border-0 bg-gradient-to-b from-zinc-200 via-zinc-100 to-zinc-50 shadow-none dark:from-white/10 dark:via-white/5 dark:to-transparent">
                        <StepBadge number={1} />
                        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-3/5 rounded-t-xl bg-gradient-to-b from-white/80 via-white/35 to-transparent dark:from-white/15 dark:via-white/5" />
                        <span aria-hidden className="pointer-events-none absolute left-1/4 top-0 h-20 w-2/3 -rotate-12 rounded-full bg-white/45 blur-xl dark:bg-white/10" />
                        <span aria-hidden className="pointer-events-none absolute inset-x-10 top-2 h-6 rounded-full bg-white/70 blur-md dark:bg-white/15" />
                        <CardHeader className="relative z-10 pb-2">
                            <CardDecorator>
                                <UserPlus className="size-6" aria-hidden />
                            </CardDecorator>

                            <h3 className="mt-3 font-medium">Create your shop</h3>
                        </CardHeader>

                    </Card>

                    <Card className="group relative border-0 bg-gradient-to-b from-zinc-200 via-zinc-100 to-zinc-50 shadow-none dark:from-white/10 dark:via-white/5 dark:to-transparent">
                        <StepBadge number={2} />
                        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-3/5 rounded-t-xl bg-gradient-to-b from-white/80 via-white/35 to-transparent dark:from-white/15 dark:via-white/5" />
                        <span aria-hidden className="pointer-events-none absolute left-1/4 top-0 h-20 w-2/3 -rotate-12 rounded-full bg-white/45 blur-xl dark:bg-white/10" />
                        <span aria-hidden className="pointer-events-none absolute inset-x-10 top-2 h-6 rounded-full bg-white/70 blur-md dark:bg-white/15" />
                        <CardHeader className="relative z-10 pb-2">
                            <CardDecorator>
                                <Package className="size-6" aria-hidden />
                            </CardDecorator>

                            <h3 className="mt-3 font-medium">Add products &amp; stock</h3>
                        </CardHeader>

                    </Card>

                    <Card className="group relative border-0 bg-gradient-to-b from-zinc-200 via-zinc-100 to-zinc-50 shadow-none dark:from-white/10 dark:via-white/5 dark:to-transparent">
                        <StepBadge number={3} />
                        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-3/5 rounded-t-xl bg-gradient-to-b from-white/80 via-white/35 to-transparent dark:from-white/15 dark:via-white/5" />
                        <span aria-hidden className="pointer-events-none absolute left-1/4 top-0 h-20 w-2/3 -rotate-12 rounded-full bg-white/45 blur-xl dark:bg-white/10" />
                        <span aria-hidden className="pointer-events-none absolute inset-x-10 top-2 h-6 rounded-full bg-white/70 blur-md dark:bg-white/15" />
                        <CardHeader className="relative z-10 pb-2">
                            <CardDecorator>
                                <CheckCircle className="size-6" aria-hidden />
                            </CardDecorator>

                            <h3 className="mt-3 font-medium">Sell &amp; track money</h3>
                        </CardHeader>

                    </Card>
                </div>
            </div>
        </section>
    )
}

const StepBadge = ({ number }: { number: number }) => (
    <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-lg ring-4 ring-background">
            {number}
        </div>
    </div>
)

const CardDecorator = ({ children }: { children: ReactNode }) => (
    <div aria-hidden className="relative mx-auto size-36 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]">
        <div className="absolute inset-0 [--border:black] dark:[--border:white] bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:24px_24px] opacity-10"/>
        <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-t border-l">{children}</div>
    </div>
)