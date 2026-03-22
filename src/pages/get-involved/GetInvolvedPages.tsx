import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import HighlightSection from "@/components/sections/HighlightSection";
import FormModule from "@/components/sections/FormModule";
import SectionBlock from "@/components/sections/SectionBlock";
import FAQModule from "@/components/sections/FAQModule";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Volunteer = () => (
  <PageLayout>
    <HeroBanner pageTitle="Volunteer With Us" subtitle="[Volunteer page subtitle]" />
    <HighlightSection id="volunteer-why" title="[Why Volunteer]" />
    <SectionBlock id="volunteer-roles" title="[Volunteer Roles]" variant="muted" />
    <FormModule id="volunteer-form" title="[Volunteer Application]" fields={["Full Name", "Email", "Phone", "City", "Area of Interest", "Message"]} />
    <FAQModule id="volunteer-faq" title="[Volunteer FAQs]" />
  </PageLayout>
);

export const Internships = () => (
  <PageLayout>
    <HeroBanner pageTitle="Internship Programs" />
    <HighlightSection id="internship-overview" title="[Internship Overview]" />
    <SectionBlock id="internship-programs" title="[Available Programs]" variant="muted" />
    <FormModule id="internship-form" title="[Apply for Internship]" fields={["Full Name", "Email", "Institution", "Duration", "Message"]} hasFileUpload />
  </PageLayout>
);

const partnershipOptions = [
  {
    title: "Monthly donations",
    description:
      "Charity doesn’t always mean – handing over pre-loved clothes, household items and food to humans. In a country where lowest budget gets allotted for animals, birds upkeep and maintenance, monthly donations to advocacy organizations can help improve social responsibility towards building healthy environment.",
  },
  {
    title: "CSR grants",
    description:
      "CSR in India is largely restricted to child education, infrastructure development and environment. Environment is further stereotyped as water, air conservation and a small % of animal welfare. Animal welfare is further stereotyped and limited to wildlife. And wildlife funds are allotted for rescue and rehabilitation or research studies only.\n\nThere are no CSR grants for animal advocacy, urban animals like horses, pigs, donkeys, monkeys are hardly discussed. There are no programs to support them.\n\nIf you are a donor or an advocate of Sahavarthin, then help us get CSR grants.",
  },
  {
    title: "Advocate with us",
    description:
      "With our Pan India and Pan local reach, you can advertise and advocate compassion with us. We can help reduce your marketing cost while increasing the reach for your products through well curated campaigns.",
  },
  {
    title: "Media partners",
    description:
      "Part of media? Speak for animals through us. Publish our content.",
  },
  {
    title: "Volunteer with us",
    description:
      "It takes a village to even help a single cow. We will always need volunteers who can enhance our projects through their skills, who can provide field support.",
  },
  {
    title: "Internship",
    description:
      "If you are a school or college, think beyond usual environment projects of taking students to shelters and zoos. Join us to take up advocacy projects that can help students understand the bigger picture about prevention is better than cure. We need more people to propagate protection and care for species than just treat the wounded.",
  },
];

const partnerDetails = [
  { overhead: "Full name", description: "Sahavarthin Animal Welfare Trust" },
  { overhead: "Type", description: "Charitable Trust" },
  { overhead: "Head office", description: "Kodichikkanahalli, Bengaluru, Karnataka, India - 560076" },
  { overhead: "Email", description: "Please use the domain based email ID on godaddy" },
  { overhead: "Phone number", description: "9535475235" },
  { overhead: "Registered", description: "BNG(U)JNR1301 2022-23/BK" },
  { overhead: "Darpan ID", description: "KA/2023/0345077" },
  { overhead: "Pan No.", description: "ABGTS2170N" },
  { overhead: "80G – 12AA", description: "ABGTS2170NF20241" },
  { overhead: "CSR -1", description: "CSR00099744" },
  {
    overhead: "Account details",
    description:
      "Account number: 50200080511039\nIFSC CODE: HDFC0003635\nBranch: Jayanagar 4th block branch",
  },
  { overhead: "UPI ID", description: "sahavarthinanimalwel.68044678@hdfcbank" },
  { overhead: "Razor Pay", description: "https://razorpay.me/@sahavarthinanimalwelfaretrust" },
];

export const PartnerWithUs = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-80px" });
  const enquiryTypes = ["Partner", "CSR", "Media", "Volunteer", "Internship", "Other"] as const;
  const [selectedEnquiry, setSelectedEnquiry] = useState<(typeof enquiryTypes)[number]>("Partner");

  const enquiryConfig: Record<(typeof enquiryTypes)[number], { prompt: string; detailLabel: string; detailPlaceholder: string }> = {
    Partner: {
      prompt: "Tell us what kind of partnership or collaboration you want to build with Sahavarthin.",
      detailLabel: "Partnership Proposal",
      detailPlaceholder: "Campaign, long-term partnership, support model, or collaboration idea",
    },
    CSR: {
      prompt: "Share your CSR focus area, expected support model, and any timeline or budget context.",
      detailLabel: "CSR Proposal",
      detailPlaceholder: "CSR objective, geography, expected outcomes, and decision timeline",
    },
    Media: {
      prompt: "Tell us what kind of media collaboration, publishing support, or campaign visibility you have in mind.",
      detailLabel: "Media Requirement",
      detailPlaceholder: "Story format, platform, publishing idea, or awareness campaign brief",
    },
    Volunteer: {
      prompt: "Tell us how you want to volunteer and what kind of field or skill-based support you can offer.",
      detailLabel: "Volunteer Interest",
      detailPlaceholder: "Field support, design, research, legal, operations, or outreach support",
    },
    Internship: {
      prompt: "Tell us your institution, learning goal, and the kind of advocacy project you want to work on.",
      detailLabel: "Internship Interest",
      detailPlaceholder: "Institution, duration, project interest, and expected learning outcome",
    },
    Other: {
      prompt: "Tell us what kind of enquiry you have and how you want to connect with the organization.",
      detailLabel: "Enquiry Subject",
      detailPlaceholder: "Describe your enquiry briefly",
    },
  };

  const activeConfig = enquiryConfig[selectedEnquiry];

  return (
    <PageLayout>
      <HeroBanner
        pageTitle="Partner With Us"
        subtitle="Invest in ecosystems before crisis forces society to remember their value."
      />

      <section
        ref={contentRef}
        className="relative overflow-hidden py-16 md:py-24"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.18) 48%, hsl(var(--hero-warm-white)) 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute left-0 top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.55) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute right-0 top-[28rem] h-80 w-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
        />

        <div className="container-page px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-10 items-start mb-12">
              <div
                className="rounded-[30px] border p-7 md:p-9 flex flex-col"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.9)",
                  borderColor: "hsl(var(--hero-leaf) / 0.14)",
                  boxShadow: "0 24px 64px -42px hsl(var(--hero-forest) / 0.35)",
                }}
              >
                <p
                  className="font-hero-body text-xs uppercase tracking-[0.32em] mb-4"
                  style={{ color: "hsl(var(--hero-leaf))" }}
                >
                  Why Partner
                </p>
                <h2
                  className="font-hero-heading text-4xl md:text-[3.8rem] leading-[0.96] mb-6"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  Partnering here
                  <br />
                  is not charity
                  <br />
                  as optics.
                </h2>
                <div className="space-y-6">
                  <p
                    className="font-hero-body text-[17px] md:text-[18px] leading-[1.8] font-medium"
                    style={{ color: "hsl(var(--hero-forest) / 0.9)" }}
                  >
                    In 5 – 7 years from now, chemical overload in our water, air and food will be so high that, the value of scavengers, seed dispersers, natural pest controllers will come up automatically.
                  </p>
                  <p
                    className="font-hero-body text-[16px] md:text-[17px] leading-[1.85]"
                    style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                  >
                    Going back to natural solutions instead of industrialized chemical solutions is inevitable. Nature was, is and will always be the source of life. Air purifiers, water purifiers, Air conditioners, water softeners, oxygen cylinders cannot save us.
                  </p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="grid grid-cols-1 gap-5"
              >
                <div
                  className="rounded-[30px] border p-5"
                  style={{
                    backgroundColor: "hsl(var(--hero-sand) / 0.12)",
                    borderColor: "hsl(var(--hero-leaf) / 0.08)",
                    boxShadow: "0 24px 60px -38px hsl(var(--hero-forest) / 0.3)",
                  }}
                >
                  <AspectRatio ratio={16 / 11}>
                    <div
                      className="h-full w-full rounded-[24px] border flex flex-col items-center justify-center px-6 text-center"
                      style={{
                        background:
                          "linear-gradient(145deg, hsl(var(--hero-sand) / 0.45), hsl(var(--hero-warm-white)))",
                        borderColor: "hsl(var(--hero-leaf) / 0.1)",
                        color: "hsl(var(--hero-forest) / 0.7)",
                      }}
                      role="img"
                      aria-label="Placeholder for partner with us image"
                    >
                      <span className="font-hero-body text-xs uppercase tracking-[0.32em] mb-3" style={{ color: "hsl(var(--hero-forest) / 0.4)" }}>
                        Image Placeholder
                      </span>
                      <span className="font-hero-heading text-3xl leading-tight max-w-[16rem]">
                        Add a campaign, civic action, or partnership visual here
                      </span>
                    </div>
                  </AspectRatio>
                </div>

                <div
                  className="rounded-[26px] border p-6"
                  style={{
                    backgroundColor: "hsl(var(--hero-sand) / 0.28)",
                    borderColor: "hsl(var(--hero-leaf) / 0.12)",
                  }}
                >
                  <p
                    className="font-hero-heading text-2xl md:text-[2.2rem] leading-[1.2] mb-4"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    We are inviting you to be the CHANGE MAKERS.
                  </p>
                  <p
                    className="font-hero-body text-[16px] md:text-[17px] leading-[1.85]"
                    style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
                  >
                    We are inviting you to be the CHANGE MAKERS who understood the essence of life and nature much before the society caught up and invest in our solutions for a safe future that protects not just water and air but all components of the eco-system.
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                      "Future-facing advocacy",
                      "Nature as infrastructure",
                      "Urban species inclusion",
                      "Pan India + Pan local reach",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-[16px] px-4 py-3"
                        style={{ backgroundColor: "hsl(var(--hero-warm-white) / 0.55)" }}
                      >
                        <p
                          className="font-hero-body text-sm leading-relaxed"
                          style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                        >
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 gap-6 mb-14">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="grid grid-cols-1 gap-4"
              >
                {partnershipOptions.map((item, index) => (
                  <article
                    key={item.title}
                    className="rounded-[24px] border p-5 md:p-6"
                    style={{
                      backgroundColor:
                        index % 3 === 0
                          ? "hsl(var(--hero-sand) / 0.28)"
                          : index % 3 === 1
                            ? "hsl(var(--hero-warm-white) / 0.92)"
                            : "hsl(var(--hero-warm-white) / 0.84)",
                      borderColor: "hsl(var(--hero-leaf) / 0.14)",
                      boxShadow: "0 18px 42px -32px hsl(var(--hero-forest) / 0.28)",
                    }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-[72px_minmax(0,220px)_minmax(0,1fr)] gap-4 md:gap-5 items-start">
                      <span
                        className="font-hero-heading text-3xl md:text-4xl leading-none"
                        style={{ color: "hsl(var(--hero-saffron) / 0.8)" }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className="font-hero-heading text-2xl leading-[1.05] md:pt-1"
                        style={{ color: "hsl(var(--hero-forest))" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="font-hero-body text-[15px] md:text-[16px] leading-[1.8]"
                        style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </motion.div>
            </div>

            <motion.div
              id="partner-details"
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="rounded-[26px] border overflow-hidden mb-14"
              style={{
                borderColor: "hsl(var(--hero-leaf) / 0.16)",
                boxShadow: "0 24px 64px -42px hsl(var(--hero-forest) / 0.3)",
              }}
            >
              <div
                className="grid grid-cols-[190px_minmax(0,1fr)] md:grid-cols-[240px_minmax(0,1fr)]"
                style={{ backgroundColor: "hsl(var(--hero-leaf))" }}
              >
                <p className="px-4 py-3 font-hero-body text-sm font-semibold text-white border-r" style={{ borderColor: "hsl(var(--hero-warm-white) / 0.18)" }}>
                  Overhead
                </p>
                <p className="px-4 py-3 font-hero-body text-sm font-semibold text-white">Description</p>
              </div>

              {partnerDetails.map((row, index) => (
                <div
                  key={row.overhead}
                  className="grid grid-cols-[190px_minmax(0,1fr)] md:grid-cols-[240px_minmax(0,1fr)] border-t"
                  style={{
                    borderColor: "hsl(var(--hero-leaf) / 0.18)",
                    backgroundColor:
                      index % 2 === 0
                        ? "hsl(var(--hero-sand) / 0.35)"
                        : "hsl(var(--hero-warm-white) / 0.92)",
                  }}
                >
                  <p
                    className="px-4 py-3 font-hero-body text-base font-semibold border-r"
                    style={{ color: "hsl(var(--hero-forest))", borderColor: "hsl(var(--hero-leaf) / 0.15)" }}
                  >
                    {row.overhead}
                  </p>
                  <div className="px-4 py-3">
                    {row.overhead === "Razor Pay" ? (
                      <a
                        href={row.description}
                        target="_blank"
                        rel="noreferrer"
                        className="font-hero-body text-base break-all underline"
                        style={{ color: "hsl(var(--hero-forest) / 0.82)" }}
                      >
                        {row.description}
                      </a>
                    ) : (
                      <p
                        className="font-hero-body text-base whitespace-pre-line"
                        style={{ color: "hsl(var(--hero-forest) / 0.82)" }}
                      >
                        {row.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

    </PageLayout>
  );
};

export const CSRCollaboration = () => (
  <PageLayout>
    <HeroBanner pageTitle="Corporate / CSR Collaboration" />
    <HighlightSection id="csr-overview" title="[CSR Overview]" />
    <SectionBlock id="csr-benefits" title="[Benefits of CSR Partnership]" variant="muted" />
    <SectionBlock id="csr-projects" title="[CSR Projects]" />
    <FormModule id="csr-form" title="[CSR Inquiry Form]" fields={["Company Name", "Contact Person", "Email", "Phone", "CSR Budget Range", "Message"]} />
  </PageLayout>
);

export const AwarenessSessions = () => (
  <PageLayout>
    <HeroBanner pageTitle="Awareness Sessions" />
    <HighlightSection id="awareness-overview" title="[Session Overview]" />
    <SectionBlock id="session-types" title="[Types of Sessions]" variant="muted" />
    <FormModule id="awareness-form" title="[Request a Session]" fields={["Organization/School Name", "Contact Person", "Email", "Phone", "Preferred Date", "Audience Size", "Message"]} />
  </PageLayout>
);
