'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Rocket, Globe, Package, CreditCard, Truck, Users, type LucideIcon } from 'lucide-react'
import Link from 'next/link'

type FAQItem = {
    id: string
    icon: LucideIcon
    question: string
    answer: string
}

export default function FAQs() {
    const faqItems: FAQItem[] = [
        {
            id: 'item-1',
            icon: Rocket,
            question: 'Do I need coding or computer knowledge?',
            answer: 'No. Add your shop, add your products, and start selling. If you get stuck, our team helps you set up.',
        },
        {
            id: 'item-2',
            icon: Globe,
            question: 'Is an online store included?',
            answer: 'Yes. Your products also appear on your own website. It uses the same stock — sell at the counter and online from one place.',
        },
        {
            id: 'item-3',
            icon: Package,
            question: 'What can I manage in Cometra?',
            answer: 'Sales, stock, expenses, customer dues, profit, staff and online orders — everything a shop needs, in one app.',
        },
        {
            id: 'item-4',
            icon: CreditCard,
            question: 'How do customers pay?',
            answer: 'Take cash, card, bKash, Nagad and other payments — at the counter and on your online store.',
        },
        {
            id: 'item-5',
            icon: Truck,
            question: 'How do online deliveries work?',
            answer: 'Book delivery with partners like Pathao, Paperfly and eCourier from your order. No separate apps to manage.',
        },
        {
            id: 'item-6',
            icon: Users,
            question: 'Can I run more than one shop or add staff?',
            answer: 'Yes. You can manage multiple shops, give each staff member their own login, and see everything as the owner.',
        },
    ]

    return (
        <section id="faq" className="bg-muted dark:bg-background py-12 md:py-16">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div className="flex flex-col gap-10 md:flex-row md:gap-16">
                    <div className="md:w-1/3">
                        <div className="sticky top-20">
                            <h2 className="mt-4 text-3xl font-bold">Questions Shop Owners Ask</h2>
                            <p className="text-muted-foreground mt-4">
                                Still need help? Talk to our{' '}
                                <Link
                                    href="#"
                                    className="text-green-700 dark:text-green-400 font-medium hover:underline">
                                    24/7 support team
                                </Link>
                            </p>
                        </div>
                    </div>
                    <div className="md:w-2/3">
                        <Accordion
                            type="single"
                            collapsible
                            className="w-full space-y-2">
                            {faqItems.map((item) => (
                                <AccordionItem
                                    key={item.id}
                                    value={item.id}
                                    className="bg-background shadow-xs rounded-lg border px-4 last:border-b">
                                    <AccordionTrigger className="cursor-pointer items-center py-5 hover:no-underline">
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-6">
                                                <item.icon
                                                    className="m-auto size-4"
                                                />
                                            </div>
                                            <span className="text-base">{item.question}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pb-5">
                                        <div className="px-9">
                                            <p className="text-base">{item.answer}</p>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    )
}