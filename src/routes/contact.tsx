import { createFileRoute } from "@tanstack/react-router";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { ContactDetails } from "@/components/site/HomeSections";
import { PageHero, SectionHeading, SiteLayout } from "@/components/site/SiteLayout";
import { container } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Contact details, map link and an enquiry form for the academy."),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="We Would Like to Hear From You" text="Reach the academy office for general questions, visits and admissions guidance." image="/images/about-building.jpg" />
      <section className={`${container} grid gap-14 py-20 lg:grid-cols-[2fr_3fr]`}>
        <div>
          <SectionHeading eyebrow="Academy Office" title="Contact Information" />
          <div className="mt-10">
            <ContactDetails />
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Enquiry" title="Send a Message" />
          <div className="mt-8">
            <EnquiryForm type="Contact" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
