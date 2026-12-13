'use client'
import React from 'react'
import { Menu, X, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AnimatedGroup } from '@/components/ui/animated-group'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { ProgressiveBlur } from '@/components/ui/progressive-blur'
import { RainbowButton } from '@/components/ui/rainbow-button'

const transitionVariants = {
    item: {
        hidden: {
            opacity: 0,
            filter: 'blur(4px)',
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            transition: {
                type: 'spring',
                bounce: 0.15,
                duration: 0.85,
            },
        },
    },
}

export function HeroSection() {
    return (
        <>
            <HeroHeader />

            <main className="overflow-hidden relative">

                <section>
                    <div className="relative mx-auto max-w-6xl px-6 pt-32 lg:pb-8 lg:pt-48">
                        <div className="relative z-10 mx-auto max-w-4xl text-center">
                            <AnimatedGroup
                                variants={{
                                    container: {
                                        visible: {
                                            transition: {
                                                staggerChildren: 0.08,
                                                delayChildren: 0.08,
                                            },
                                        },
                                    },
                                    ...transitionVariants,
                                }}
                            >
                                <div className="flex items-center justify-center mb-6">
                                    <div className="flex items-center rounded-full border border-border bg-background p-1 shadow shadow-black/5">
                                        <div className="flex -space-x-1.5">
                                            <img
                                                className="rounded-full ring-1 ring-background"
                                                src="/images/avatars/1.png"
                                                width={20}
                                                height={20}
                                                alt="Store Owner 01"
                                            />
                                            <img
                                                className="rounded-full ring-1 ring-background"
                                                src="/images/avatars/2.png"
                                                width={20}
                                                height={20}
                                                alt="Store Owner 02"
                                            />
                                            <img
                                                className="rounded-full ring-1 ring-background"
                                                src="/images/avatars/3.png"
                                                width={20}
                                                height={20}
                                                alt="Store Owner 03"
                                            />
                                            <img
                                                className="rounded-full ring-1 ring-background"
                                                src="/images/avatars/4.png"
                                                width={20}
                                                height={20}
                                                alt="Store Owner 04"
                                            />
                                        </div>
                                        <p className="px-2 text-xs text-muted-foreground">
                                            Trusted by <strong className="font-medium text-foreground">100+</strong> local shops
                                        </p>
                                    </div>
                                </div>

                                <h1 className="text-balance text-4xl font-medium sm:text-5xl md:text-6xl">
                                    Run Your Whole Shop in One App
                                </h1>

                                <p className="mx-auto mt-6 max-w-2xl text-pretty text-sm">
                                    Cometra is your POS, online store, stock book and accounts — all in one. Sell at the counter, sell online, and see your profit clearly.
                                </p>

                                <div className="mt-12">
                                <a
                                    href={'https://app.cometra.cloud'}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <RainbowButton>Start for Free</RainbowButton>
                                </a>

                                </div>

                            </AnimatedGroup>
                        </div>
                    </div>
                </section>

                {/* Product screenshot in a video-style frame, directly after the main CTA */}
                <section>
                    <div className="relative mx-auto max-w-6xl px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
                        <div className="overflow-hidden rounded-2xl border border-border shadow-2xl shadow-black/10 ring-1 ring-black/5">
                            <img
                                src="/images/hero.png"
                                alt="Cometra dashboard showing sales, revenue, expenses and profit"
                                width={1350}
                                height={690}
                                fetchPriority="high"
                                className="block h-auto w-full"
                            />
                        </div>
                    </div>
                </section>

                <LogoCloud />
            </main>
        </>
    )
}

const menuItems = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
]

const HeroHeader = () => {
    const [menuState, setMenuState] = React.useState(false)
    const [isScrolled, setIsScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className="fixed inset-x-0 top-0 group z-20 px-2">
                <div className={cn('mx-auto mt-2 max-w-6xl px-4 transition-all duration-300 sm:px-6 lg:px-12', isScrolled && 'bg-background/50 max-w-4xl rounded-2xl border backdrop-blur-lg lg:px-5')}>
                    <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                        <div className="flex w-full min-w-0 items-center justify-between gap-4 lg:w-auto">
                            <Link
                                href="/"
                                aria-label="home"
                                className="flex items-center space-x-2">
                                <Logo />
                            </Link>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
                                className="relative z-20 block shrink-0 cursor-pointer p-2.5 lg:hidden">
                                <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                            </button>
                        </div>

                        <div className="absolute inset-0 m-auto hidden size-fit lg:block">
                            <ul className="flex gap-8 text-sm">
                                {menuItems.map((item, index) => (
                                    <li key={index}>
                                        <Link
                                            href={item.href}
                                            className="text-foreground/80 hover:text-foreground block duration-150">
                                            <span>{item.name}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-background group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full max-w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent">
                            <div className="lg:hidden">
                                <ul className="space-y-6 text-base">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <Link
                                                href={item.href}
                                                className="text-foreground/80 hover:text-foreground block duration-150">
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                                <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className={cn(isScrolled && 'lg:hidden')}>
                                    <a href={'https://app.cometra.cloud'}target="_blank" rel="noopener noreferrer">
                                        <span>Login</span>
                                    </a>
                                </Button>
                                <Button
                                    asChild
                                    size="sm"
                                    className={cn(isScrolled && 'lg:hidden')}>
                                    <a href={'https://app.cometra.cloud'} target="_blank" rel="noopener noreferrer">
                                        <span>Start for Free</span>
                                    </a>
                                </Button>
                                <Button
                                    asChild
                                    size="sm"
                                    className={cn(isScrolled ? 'lg:inline-flex' : 'hidden')}>
                                    <a href={'https://app.cometra.cloud'} target="_blank" rel="noopener noreferrer">
                                        <span>Start for Free</span>
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}

const LogoCloud = () => {
    const brandLogos = [
        // fallback external URLs (used when public/brands is empty)
        '/images/brands/1.png',
        '/images/brands/2.png',
        '/images/brands/3.png',
        '/images/brands/4.png',
        // 'https://html.tailus.io/blocks/customers/lemonsqueezy.svg',
        // 'https://html.tailus.io/blocks/customers/laravel.svg',
        // 'https://html.tailus.io/blocks/customers/lilly.svg',
        // 'https://html.tailus.io/blocks/customers/openai.svg',
    ];

    return (
        <section className="bg-background pb-16 md:pb-24">
            <div className="group relative m-auto max-w-6xl px-6">
                <div className="flex flex-col items-center md:flex-row">
                    <div className="inline md:max-w-44 md:border-r md:pr-6">
                        <p className="text-end text-sm">Shops using Cometra</p>
                    </div>
                    <div className="relative py-6 md:w-[calc(100%-11rem)]">
                        <InfiniteSlider
                            speedOnHover={20}
                            speed={40}
                            gap={112}>
                            {brandLogos.map((src, i) => (
                                <div className="flex" key={i}>
                                    <img
                                        className="mx-auto h-6 w-fit dark:invert"
                                        src={src}
                                        alt={`Brand ${i + 1}`}
                                        height="24"
                                        width="auto"
                                    />
                                </div>
                            ))}
                        </InfiniteSlider>

                        <div className="bg-linear-to-r from-background absolute inset-y-0 left-0 w-20"></div>
                        <div className="bg-linear-to-l from-background absolute inset-y-0 right-0 w-20"></div>
                        <ProgressiveBlur
                            className="pointer-events-none absolute left-0 top-0 h-full w-20"
                            direction="left"
                            blurIntensity={1}
                        />
                        <ProgressiveBlur
                            className="pointer-events-none absolute right-0 top-0 h-full w-20"
                            direction="right"
                            blurIntensity={1}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

const Logo = ({ className }: { className?: string }) => {
    return (
        <div className={cn('flex items-center gap-2', className)}>
            {/* <Store className="size-6 text-primary" /> */}
            {/* <span className="text-xl font-bold">Cometra</span> */}
            <img src="/images/logo.png" alt="Cometra" width={1595} height={338} className='h-10 w-auto'/>
        </div>
    )
}