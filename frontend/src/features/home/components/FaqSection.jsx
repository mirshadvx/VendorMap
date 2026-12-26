import { Info } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "@/components/shared/Reveal"
import { SectionHeading } from "@/components/shared/SectionHeading"

const faqs = [
  {
    id: "what-is-vendormap",
    question: "What is VendorMap?",
    answer:
      "VendorMap is a location-based discovery platform that connects street vendors with local customers. Buyers can see where vendors are, what they sell and what they charge. Sellers can share their current selling location and products. This homepage is an early preview that uses sample data for Kozhikode, Kerala.",
  },
  {
    id: "find-nearby-vendors",
    question: "How do I find nearby vendors?",
    answer:
      "Search or filter the sample vendors on this page, then select View on map on any vendor card to highlight that stall on the map. You can select Use my location to estimate distances from where you are. Live vendor listings are not part of this phase yet.",
  },
  {
    id: "vendor-location-changes",
    question: "Can vendors change their location?",
    answer:
      "Yes. That is a core part of VendorMap. In the full product, vendors will update their selling location whenever they move during the day. Seller tools are planned for a later phase, so the vendors shown now are demonstration samples.",
  },
  {
    id: "compare-prices",
    question: "Can I compare product prices?",
    answer:
      "You can open any sample vendor card or map popup to see example product prices in Indian rupees. Once real vendor listings are available, VendorMap will let you compare live prices between nearby vendors.",
  },
  {
    id: "delivery",
    question: "Does VendorMap deliver products?",
    answer:
      "No. VendorMap is a discovery platform, not a delivery service. You find a vendor, then visit the stall and buy directly from them. Delivery is not part of the initial version.",
  },
  {
    id: "become-a-seller",
    question: "How can I become a seller?",
    answer:
      "Seller accounts and registration are coming in a later phase. You can select Register as a seller on this page to see the current status. No personal details are collected today.",
  },
]

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <span id="faq-heading">
                Questions,{" "}
                <span className="text-gradient-accent">answered.</span>
              </span>
            }
            description="A clear look at what VendorMap does today and what is coming next."
          />
          <Reveal delay={0.05}>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/6 px-4 py-4 text-sm leading-relaxed text-ink-soft">
              <span
                className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary"
                aria-hidden="true"
              >
                <Info className="size-3.5" />
              </span>
              <p>
                During this phase, the homepage uses clearly marked sample
                data. No real accounts, listings or payments are active.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="min-w-0 lg:col-span-8" delay={0.08}>
          <div className="rounded-[1.75rem] border border-border bg-card px-5 shadow-card sm:px-7">
            <Accordion
              type="single"
              collapsible
              defaultValue="what-is-vendormap"
              className="w-full"
            >
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-b border-border last:border-b-0"
                >
                  <AccordionTrigger className="py-5 text-left font-heading text-base font-semibold tracking-[-0.01em] text-foreground hover:no-underline sm:text-[17px]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pr-8 pb-5 text-sm leading-[1.7] text-muted-foreground sm:text-[15px]">
                    <p>{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
