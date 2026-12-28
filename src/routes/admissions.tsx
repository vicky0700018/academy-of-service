import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Icon } from "@/components/site/Icon";
import { Reveal } from "@/components/site/Reveal";
import { PageHero, SectionHeading, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/admissions")({
  head: () => pageHead("Admissions", "Eligibility, application process, required documents, FAQs and an admission enquiry form."),
  component: AdmissionsPage,
});

function AdmissionsPage() {
  const { admissions, faqs } = useSite();
  return (
    <SiteLayout>
      <PageHero eyebrow="Admissions" title="Begin Your Application" text={admissions.intro} image="/images/about-assembly.jpg" />
      <section className={`${container} grid gap-12 py-20 lg:grid-cols-2`}>
        <Reveal className="rounded-sm border border-border bg-card p-8 shadow-elegant">
          <h2 className="flex items-center gap-3 text-3xl text-navy">
            <Icon name="users" className="h-7 w-7 text-gold-deep" /> Eligibility
          </h2>
          <ul className="mt-6 grid gap-3">
            {admissions.eligibility.map((e) => (
              <li key={e} className="flex gap-3">
                <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-gold-deep" /> {e}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="rounded-sm border border-gold/50 bg-navy p-8 text-offwhite shadow-elegant">
          <h2 className="flex items-center gap-3 text-3xl">
            <Icon name="book" className="h-7 w-7 text-gold" /> Required Documents
          </h2>
          <ul className="mt-6 grid gap-3 text-offwhite/85">
            {admissions.documents.map((e) => (
              <li key={e} className="flex gap-3">
                <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-gold" /> {e}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
      <section className="bg-muted py-20">
        <div className={container}>
          <SectionHeading eyebrow="Application Process" title="Five Steps to Admission" center />
          <ol className="mt-14 grid gap-8 md:grid-cols-5">
            {admissions.process.map((step, i) => (
              <li key={step} className="relative text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-navy font-display text-xl text-gold">{i + 1}</span>
                {i < admissions.process.length - 1 && <span className="absolute left-[calc(50%+2.25rem)] top-7 hidden h-px w-[calc(100%-4.5rem)] bg-gold/60 md:block" />}
                <p className="mt-4 text-base text-foreground/85">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={`${container} grid gap-14 py-20 lg:grid-cols-2`}>
        <div>
          <SectionHeading eyebrow="FAQs" title="Common Questions" />
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((f) => (
              <AccordionItem key={f.id} value={f.id}>
                <AccordionTrigger className="text-left font-display text-lg text-navy">{f.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div id="enquiry">
          <SectionHeading eyebrow="Admission Enquiry" title="Ask the Admissions Desk" />
          <div className="mt-8">
            <EnquiryForm type="Admission" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
