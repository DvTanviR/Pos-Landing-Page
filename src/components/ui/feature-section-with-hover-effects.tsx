import { cn } from "@/lib/utils";
import {
  IconAdjustmentsBolt,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
} from "@tabler/icons-react";
import {
  Store,
  ShoppingCart,
  Package,
  CreditCard,
  Truck,
  Globe,
  BarChart3,
  Headphones,
} from "lucide-react";

export function FeaturesSectionWithHoverEffects() {
  const features = [
    {
      title: "POS Billing",
      description:
        "Bill in seconds at the counter. Scan a barcode, take payment, done.",
      icon: <ShoppingCart className="size-6" />,
    },
    {
      title: "Online Store Included",
      description:
        "Your own website, free. Customers order online — stock updates itself.",
      icon: <Globe className="size-6" />,
    },
    {
      title: "Stock / Inventory",
      description:
        "Know what you have, and what is running low. No separate stock book.",
      icon: <Package className="size-6" />,
    },
    {
      title: "Money & Profit",
      description:
        "Sales, expenses, dues and profit — clear to see, every day.",
      icon: <BarChart3 className="size-6" />,
    },
    {
      title: "All Payments",
      description:
        "Cash, card, bKash or Nagad — at the counter and online.",
      icon: <CreditCard className="size-6" />,
    },
    {
      title: "Delivery",
      description:
        "Send online orders with Pathao, Paperfly or eCourier.",
      icon: <Truck className="size-6" />,
    },
    {
      title: "Shops & Staff",
      description:
        "One shop or many. Every staff member gets their own login.",
      icon: <Store className="size-6" />,
    },
    {
      title: "Help When You Need It",
      description:
        "Real help by phone, email and chat — for setup and daily questions.",
      icon: <Headphones className="size-6" />,
    },
  ];
  return (
    <div id="features" className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10 py-8 max-w-7xl mx-auto">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r  py-10 relative group/feature dark:border-neutral-800",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-6 md:px-10 text-neutral-600 dark:text-neutral-400">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-6 md:px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-primary transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-[20rem] md:max-w-xs relative z-10 px-6 md:px-10">
        {description}
      </p>
    </div>
  );
};