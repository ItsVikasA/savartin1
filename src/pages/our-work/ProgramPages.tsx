import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";
import HighlightSection from "@/components/sections/HighlightSection";
import StatsCounterSection from "@/components/sections/StatsCounterSection";
import VideoSection from "@/components/sections/VideoSection";
import CarouselSection from "@/components/sections/CarouselSection";
import CTABanner from "@/components/sections/CTABanner";
import SectionBlock from "@/components/sections/SectionBlock";
import photoSadhana1 from "@/assets/Photo from Sadhana Hegde (1).jpg";
import photoSadhana2 from "@/assets/Photo from Sadhana Hegde (2).jpg";
import photoSadhana3 from "@/assets/Photo from Sadhana Hegde (3).jpg";
import photoSadhana4 from "@/assets/Photo from Sadhana Hegde (4).jpg";
import photoSadhanaMain from "@/assets/Photo from Sadhana Hegde.jpg";
import photoTime from "@/assets/TimePhoto_20241230_150636.jpg";
import photoSadhana6 from "@/assets/Photo from Sadhana Hegde (6).jpg";
import photoSadhana7 from "@/assets/Photo from Sadhana Hegde (7).jpg";
import photoSadhana8 from "@/assets/Photo from Sadhana Hegde (8).jpg";
import photoSadhana9 from "@/assets/Photo from Sadhana Hegde (9).jpg";
import photoCoexistenceEvent from "@/assets/20240407_185307.jpg";
import photoCoexistencePoster from "@/assets/IMG-20250912-WA0114.jpg";

interface ProgramPageProps {
  title: string;
  subtitle?: string;
  programId: string;
}

const ProgramPage = ({ title, subtitle, programId }: ProgramPageProps) => (
  <PageLayout>
    <HeroBanner pageTitle={title} subtitle={subtitle} />
    <HighlightSection id={`${programId}-overview`} title="[Program Overview]" />
    <StatsCounterSection id={`${programId}-impact`} title="[Program Impact]" />
    <SectionBlock id={`${programId}-approach`} title="[Our Approach]" variant="muted" />
    <VideoSection id={`${programId}-video`} title="[Program Video]" />
    <CarouselSection id={`${programId}-stories`} title="[Program Stories]" variant="accent" />
    <CTABanner id={`${programId}-cta`} title="Support This Program" buttonLabel="Donate Now" />
  </PageLayout>
);

const empowerCaretakersIntro = [
  "Animal caretakers are the front line workers or foot warriors who respond to distress calls of animals across India. Protecting & empowering animal caretakers helps us ensure animals & birds have access to clean food, water & a safe shelter at grassroots level [which is gram panchayat and ward level]. Their bond with the animals and familiarity with locals, help us build capacity as well as bring change in one locality at a time. To also familiarize them about their rights as caretakers & the rights of animals, in order to protect them without losing time in bureaucratic tangles.",
  "Animal caretakers face many kinds of challenges – They get mobbed, heckled, physically assaulted, stalked, video graphed, abused on WhatsApp and social media. The harassment ranges from mild taunts to physically abusive situations.",
  "Not every feeder can afford constant legal support through a lawyer to fight these daily battles. At the same time, it is an uphill task to stay motivated and not give up feeding, as in many urban areas, animals have no access to food or water. Their sole source of food in a day are these feeders. All these things along with a hectic schedule can cause extreme distress.",
  "2 years back, Sahavarthin was assisting with basic internal workshops to a small group of feeders who were taking our support.",
];

const feederWorkshopText =
  "Feeder workshops: We have conducted 3 – 4 feeder workshops each year in the last 3 years with 25 – 30 attendees, where we have covered details about how government and judiciary works, steps to be taken to protect themselves, things to keep handy, animal laws they must know and how to handle online harassment. Not disclosing photos due to data privacy rules about personal identifiers.";

const bbmpTieUpIntro =
  "Tie up with BBMP / GBA – Through our MoU with the Bengaluru local municipal body, we brought acknowledgement to the plight of feeders and got internal orders rolled out to double up veterinary inspectors as anti-cruelty inspectors who could accompany us or assist directly in resolving feeder conflict issues, as well as assigning feeding spots.";

const bbmpMilestones = [
  "Bengaluru became the first city to assign feeding spots in RWAs and public places even before the honourable Supreme Court made it as part of the recent stray dogs order.",
  "In November 2024, BBMP took up feeding pilot project where restaurants were tasked to share left over feed that could be fed to street dogs in areas where there are no feeders and to further enable effective neutering of these dogs.",
  "BBMP also kick started the feeding pilot project through celebration of Kukur Tihar festival where street dogs were celebrated and fed in government premises as a show of support to feeders. {This is considered as a milestone achievement for Sahavarthin as Beyond Bengaluru there are hardly any municipalities who stand by feeders in times of harassment].",
  "The project ran for a year before the format was changed to BBMP planning to cook food and serve it to 5K dogs with a budget of 3 crores set aside. However, this project got shelved due to transition of BBMP to Greater Bengaluru Authority and corresponding realignment of budgets.",
  "BBMP’s helpline – 1533 was streamlined and revamped to include feeder harassment, feeding spot assignment as new service categories which is first of its kind in the country, keeping in mind the poor implementation of animal related programs.",
  "Pics in Tie up with BBMP feeder folder.",
];

const helplineIntro =
  "Feeder Support group & Helpline: For the last 3 years we have been providing dedicated real time support for feeders’ part of our support group. Our support includes:";

const helplineSupport = [
  "Immediate guidance to handle an SOS situation",
  "Free legal guidance",
  "Assistance in filing FIR, witness statement and evidence collection as per process",
  "Providing handy contacts",
  "Liaising with municipal body, police or RWAs to resolve issues.",
  "Assistance in feeding spot assignment",
  "Our helpline handles over 50 cases per month with a dedicated team and a lawyer to assist real time.",
];

const upcomingPlans = [
  "Self-defence sessions for woman feeders",
  "Session on how to handle cyber harassment in RWAs",
  "Being the change project",
  "Reworking on feeding spot assignment process at individual corporation level.",
];

export const EmpowerCaretakers = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <PageLayout>
      <HeroBanner pageTitle="Protect the core" subtitle="Empower animal caretakers" />

      <section
        ref={contentRef}
        className="relative overflow-hidden py-16 md:py-24"
        style={{ backgroundColor: "#FBF8F2" }}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-52"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--hero-sand) / 0.24) 0%, transparent 100%)",
          }}
        />

        <div className="container-page px-6 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto rounded-[24px] border p-6 md:p-8 lg:p-10"
            style={{
              backgroundColor: "hsl(var(--hero-warm-white) / 0.95)",
              borderColor: "hsl(var(--hero-leaf) / 0.15)",
              boxShadow: "0 24px 64px -38px hsl(var(--hero-forest) / 0.4)",
            }}
          >
            <h2
              className="font-hero-heading text-3xl md:text-4xl leading-[1.12] mb-8"
              style={{ color: "hsl(var(--hero-forest))" }}
            >
              Protect the Core
            </h2>

            <div className="space-y-6 mb-10">
              {empowerCaretakersIntro.map((text, index) => (
                <motion.p
                  key={text}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.38, delay: 0.06 + index * 0.05 }}
                  className="font-hero-body text-[16px] md:text-[17px] leading-[1.85]"
                  style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="rounded-[22px] border overflow-hidden mb-10"
              style={{ borderColor: "hsl(var(--hero-leaf) / 0.2)" }}
            >
              <AspectRatio ratio={16 / 7}>
                <div
                  className="h-full w-full flex flex-col items-center justify-center text-center px-6"
                  style={{
                    background:
                      "linear-gradient(140deg, hsl(var(--hero-sand) / 0.72), hsl(var(--hero-warm-white)))",
                    color: "hsl(var(--hero-forest) / 0.72)",
                  }}
                  role="img"
                  aria-label="Placeholder for Tie up with BBMP feeder visuals"
                >
                  <span className="font-hero-body text-xs uppercase tracking-[0.3em] mb-2">
                    Image Placeholder
                  </span>
                  <span className="font-hero-heading text-2xl md:text-3xl leading-tight">
                    Pics in Tie up with BBMP feeder folder
                  </span>
                </div>
              </AspectRatio>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.42, delay: 0.22 }}
              className="space-y-7"
            >
              <h3 className="font-hero-heading text-2xl md:text-3xl" style={{ color: "hsl(var(--hero-forest))" }}>
                Our work so far:
              </h3>

              <div className="space-y-3">
                <h4 className="font-hero-heading text-xl md:text-2xl" style={{ color: "hsl(var(--hero-forest))" }}>
                  Past 
                </h4>
                <p className="font-hero-body text-[16px] md:text-[17px] leading-[1.8]" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
                  {feederWorkshopText}
                </p>
              </div>

              <div className="space-y-5">
                <h4 className="font-hero-heading text-xl md:text-2xl" style={{ color: "hsl(var(--hero-forest))" }}>
                  Ongoing 
                </h4>

                <div
                  className="rounded-[20px] border p-6 md:p-7"
                  style={{
                    backgroundColor: "hsl(var(--hero-warm-white) / 0.84)",
                    borderColor: "hsl(var(--hero-saffron) / 0.16)",
                  }}
                >
                  <p className="font-hero-body text-[16px] md:text-[17px] leading-[1.8] mb-4" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
                    {bbmpTieUpIntro}
                  </p>
                  <ul className="space-y-3 pl-5 list-disc">
                    {bbmpMilestones.map((item) => (
                      <li
                        key={item}
                        className="font-hero-body text-[16px] md:text-[17px] leading-[1.75]"
                        style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded-[20px] border p-6 md:p-7"
                  style={{
                    backgroundColor: "hsl(var(--hero-warm-white) / 0.84)",
                    borderColor: "hsl(var(--hero-saffron) / 0.16)",
                  }}
                >
                  <p className="font-hero-body text-[16px] md:text-[17px] leading-[1.8] mb-4" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
                    {helplineIntro}
                  </p>
                  <ul className="space-y-3 pl-5 list-disc">
                    {helplineSupport.map((item) => (
                      <li
                        key={item}
                        className="font-hero-body text-[16px] md:text-[17px] leading-[1.75]"
                        style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-hero-heading text-xl md:text-2xl" style={{ color: "hsl(var(--hero-forest))" }}>
                  Upcoming 
                </h4>
                <ul className="space-y-3 pl-5 list-disc">
                  {upcomingPlans.map((item) => (
                    <li
                      key={item}
                      className="font-hero-body text-[16px] md:text-[17px] leading-[1.75]"
                      style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <CTABanner id="caretakers-cta" title="Empower Our Caretakers" buttonLabel="Donate Now" />
    </PageLayout>
  );
};

export const MedicalSupport = () => (
  <PageLayout>
    <HeroBanner pageTitle="Strengthen basic support" subtitle="Provide last mile medical support for animals" />

    <section
      className="relative overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "#FBF8F2" }}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-52"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--hero-sand) / 0.24) 0%, transparent 100%)",
        }}
      />

      <MedicalSupportContent />
    </section>
    <CTABanner id="medical-support-cta" title="Support Last-Mile Medical Care" buttonLabel="Donate Now" />
  </PageLayout>
);

const medicalSupportIntro = [
  "Provide last mile medical support to all kinds of animals & birds across the country with higher focus on remote areas by providing key medicines required for generic ailments, improving village level govt. veterinary services beyond Tier 1 cities.",
  "Beyond Tier 1 cities, animals die from basic ailments like diarrhoea, tick fever, gastroenteritis, dehydration, bloody stools, allergy due to insect bite.",
  "We intend to support animals in remote areas by helping them with free medical kits in phase 1 of this project and then push state governments to increase their medical support in these areas gradually through better budget allotment & government clinic management in phase 2.",
];

const medicalSupportPast =
  "In 2023 – 24, we have spent around 60K supporting feeders in Muduvalli, Shivamogga and panchayat limits in Bengaluru in buying medicines for cows. However, due to lack of funds, this objective was put on hold and will be picked up in last quarter on 2026.";

const MedicalSupportContent = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <div ref={contentRef} className="container-page px-6 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto rounded-[24px] border p-6 md:p-8 lg:p-10"
        style={{
          backgroundColor: "hsl(var(--hero-warm-white) / 0.95)",
          borderColor: "hsl(var(--hero-leaf) / 0.15)",
          boxShadow: "0 24px 64px -38px hsl(var(--hero-forest) / 0.4)",
        }}
      >
        <div className="space-y-6 mb-10">
          {medicalSupportIntro.map((text, index) => (
            <motion.p
              key={text}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.38, delay: 0.06 + index * 0.05 }}
              className="font-hero-body text-[16px] md:text-[17px] leading-[1.85]"
              style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
            >
              {text}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, delay: 0.2 }}
          className="rounded-[22px] border p-6 md:p-8"
          style={{
            background: "linear-gradient(180deg, hsl(var(--hero-sand) / 0.22) 0%, hsl(var(--hero-warm-white)) 100%)",
            borderColor: "hsl(var(--hero-leaf) / 0.15)",
          }}
        >
          <p
            className="font-hero-heading text-2xl md:text-[2.1rem] mb-5"
            style={{ color: "hsl(var(--hero-forest))" }}
          >
            Our work so far:
          </p>
          <p
            className="font-hero-heading text-xl md:text-2xl mb-3"
            style={{ color: "hsl(var(--hero-forest))" }}
          >
            Past:
          </p>
          <p
            className="font-hero-body text-[16px] md:text-[17px] leading-[1.8]"
            style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
          >
            {medicalSupportPast}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const LegalAdvocacy = () => (
  <PageLayout>
    <HeroBanner pageTitle="Be their voice in competent forums" subtitle="Raise issues with government agencies, fight legal battles for animals" />

    <section
      className="relative overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "#FBF8F2" }}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-52"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--hero-sand) / 0.24) 0%, transparent 100%)",
        }}
      />

      <LegalAdvocacyContent />
    </section>
    <CTABanner id="legal-advocacy-cta" title="Be a Voice for Animals" buttonLabel="Donate Now" />
  </PageLayout>
);

const legalAdvocacyIntro = [
  "Raise their concerns in decisions made by government agencies in a timely manner. Fight legally on behalf of animals & birds to reduce crime against them across the country whenever required.",
  "Judiciary is very dicey in India and citizens struggle for years together to win their battles. In such a situation, animals have very limited representation and PILs are filed in a choosy form. Not every anti-animal decision or encroachment gets questioned.",
  "At the same time, rescue and rehabilitation NGOs seldom fight long legal battles. And those who fight, don’t fight for urban animals beyond cows and dogs. Cats, pigs, horses, donkeys, monkeys, peacocks, snakes, birds are still under represented in the court of law. Their loss of habitats, food source is of nobody’s concern and they come in news only when they are in conflict with humans.",
  "In India – Dogs and Cows are themselves in a very deplorable condition. Beyond them other animals don’t even have a place to get rehabilitated. Local governments are not equipped to handle treatment and holding of cats, horses, pigs, donkeys.",
  "Our effort is focused on pushing for inclusion of budget to support all animals instead of selective animals.",
  "Equip all government veterinary clinics to have capabilities to support small as well as large ruminants in the next 5 years.",
  "Intervene or file Public Interest Litigations or Writ Mandamus to protect animal rights and enable implementation of animal programs.",
];

const legalAdvocacyPast = [
  "SAHAVARTHIN ANIMAL WELFARE ... VS UNION OF INDIA is successfully registered with registration no. W.P.(C) No.-000987/2023. - Supreme Court of India – This writ was filed challenging the “Aggressive dogs SOP” that was rolled out by Animal Welfare Board of India. The issue was that the SOP did not have clear definition of what is termed as an aggressive behaviour. Aggression in dogs is a reaction and not a trait. Hence, impounding dogs randomly without factoring causes for aggression and vacuum effect would lead to increased dog bites. Unfortunately, SC disposed the PIL asking us to contest this in Karnataka HC. Karnataka at that time was not impounding dogs due to which local locus standi was missing, hence the PIL was not pursued further.",
  "We sent legal notices to media houses for misreporting Parag Desai case and blaming dogs for his death.",
  "We had filed a PIL in Madhya Pradesh- Jabalpur High Court - W.P. 2237/2024 – Gross ABC violations were found in Bhopal when dogs from houses were picked as well and relocated to forest area in a specific colony. MP was already reeling under dog bites and relocation of dogs would further aggravate dog bites. The HC bench had already passed an order on ABC Rules adherence and didn’t agree to view new evidence and violations by the municipality. The PIL was disposed.",
];

const legalAdvocacyOngoingIntro = [
  "Both the PILs filed in the last 2 years were highly relevant in highlighting failure of Animal Birth Control implementation and AWBI creating unscientific SOPs that cater to a certain NGO lobby. But the applications were not taken seriously by the courts back then.",
  "In the end of July 2025, a 2 judge bench took a suo moto matter of the death of child alleged to have Rabies and we landed at the exact same discussion of aggressive dogs and how to assess them to impound them. This petition has also brought out the abysmal implementation of ABC law across India in the last 2 decades, something we have been flagging constantly. In order to represent Karnataka, Sahavarthin intervened in this matter in October 2025.",
];

const legalAdvocacyOngoingCases = [
  "Suo moto W.P. 05/2025 – Stray dogs matter - I.A. number: 267746/2025 - Intervention application filed on: October 18, 2025. Our application was initially represented by Senior Counsel Vikas Singh who is the President of SC Bar Council Association. The second representation was done Senior Adv. Rahul Kaushik who is the Vice President of the SC Bar Council. Our argument is that the SC order does not address all factors that lead to dog bites, hence the issue despite impounding will continue to remain. At the same time, the AWBI SOP further worsens the situation by enabling shadow economy of illegal mega shelters and dog meat trade apart from creating huge economic burden and health safety concerns for individual states. Our prayer: The land identified in each district for pounds must be converted into ABC centers immediately and initiate court monitored animal birth control on war footing.",
  "Suo moto W.P. 05/2025 – Stray dogs matter - Writ Petition filed on: December 15, 2025 in Karnataka High Court - W.P. number: 38437/2025 to challenge the government order that was issued by Chief Secretary of GoK to pick and impound dogs even before shelters were created. The order was in contravention of November 7, 2025 order of SC bench which mentioned only creation of shelters and submitting compliance. This PIL was transferred to SC as per the order of SC bench.",
];

const legalAdvocacyUpcoming = [
  "One to be filed in SC challenging a dog related HC order once the final judgment in stray dogs’ matters comes out.",
  "One PIL to be filed in HC relating to Article 21 infringement in Karnataka.",
];

const legalAdvocacyClosing =
  "As most of our funds have gone into court battles this year in dog matter, Sahavarthin will focus on helping other animals by end of 2026.";

const LegalAdvocacyContent = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <div ref={contentRef} className="container-page px-6 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto rounded-[24px] border p-6 md:p-8 lg:p-10"
        style={{
          backgroundColor: "hsl(var(--hero-warm-white) / 0.95)",
          borderColor: "hsl(var(--hero-leaf) / 0.15)",
          boxShadow: "0 24px 64px -38px hsl(var(--hero-forest) / 0.4)",
        }}
      >
        <div className="space-y-6 mb-10">
          {legalAdvocacyIntro.map((text, index) => (
            <motion.p
              key={text}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.38, delay: 0.06 + index * 0.05 }}
              className="font-hero-body text-[16px] md:text-[17px] leading-[1.85]"
              style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
            >
              {text}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.18 }}
          className="rounded-[22px] border overflow-hidden mb-10"
          style={{ borderColor: "hsl(var(--hero-leaf) / 0.2)" }}
        >
          <AspectRatio ratio={16 / 7}>
            <div
              className="h-full w-full flex flex-col items-center justify-center text-center px-6"
              style={{
                background:
                  "linear-gradient(140deg, hsl(var(--hero-sand) / 0.72), hsl(var(--hero-warm-white)))",
                color: "hsl(var(--hero-forest) / 0.72)",
              }}
              role="img"
              aria-label="Placeholder for legal advocacy visuals"
            >
              <span className="font-hero-body text-xs uppercase tracking-[0.3em] mb-2">
                Image Placeholder
              </span>
              <span className="font-hero-heading text-2xl md:text-3xl leading-tight">
                Add legal advocacy and court action visual here
              </span>
            </div>
          </AspectRatio>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, delay: 0.22 }}
          className="rounded-[22px] border p-6 md:p-8 mb-8"
          style={{
            background: "linear-gradient(180deg, hsl(var(--hero-sand) / 0.22) 0%, hsl(var(--hero-warm-white)) 100%)",
            borderColor: "hsl(var(--hero-leaf) / 0.15)",
          }}
        >
          <p className="font-hero-heading text-2xl md:text-[2.1rem] mb-5" style={{ color: "hsl(var(--hero-forest))" }}>
            Past:
          </p>
          <ul className="space-y-4 pl-5 list-disc">
            {legalAdvocacyPast.map((item) => (
              <li
                key={item}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.75]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, delay: 0.26 }}
          className="rounded-[22px] border p-6 md:p-8 mb-8"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.84)",
            borderColor: "hsl(var(--hero-saffron) / 0.16)",
          }}
        >
          <p className="font-hero-heading text-2xl md:text-[2.1rem] mb-5" style={{ color: "hsl(var(--hero-forest))" }}>
            Ongoing:
          </p>
          <div className="space-y-5 mb-5">
            {legalAdvocacyOngoingIntro.map((text) => (
              <p
                key={text}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.8]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {text}
              </p>
            ))}
          </div>
          <ul className="space-y-4 pl-5 list-disc">
            {legalAdvocacyOngoingCases.map((item) => (
              <li
                key={item}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.75]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, delay: 0.3 }}
          className="rounded-[20px] border px-6 py-6 md:px-8 md:py-7"
          style={{
            background: "linear-gradient(135deg, hsl(var(--hero-sand) / 0.28), hsl(var(--hero-warm-white)))",
            borderColor: "hsl(var(--hero-saffron) / 0.18)",
          }}
        >
          <p className="font-hero-heading text-2xl md:text-[2rem] mb-4" style={{ color: "hsl(var(--hero-forest))" }}>
            Upcoming:
          </p>
          <p className="font-hero-body text-[16px] md:text-[17px] leading-[1.8] mb-4" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
            We have 2 more PILs in progress.
          </p>
          <ul className="space-y-3 pl-5 list-disc mb-5">
            {legalAdvocacyUpcoming.map((item) => (
              <li
                key={item}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.75]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="font-hero-body text-[16px] md:text-[17px] leading-[1.8]" style={{ color: "hsl(var(--hero-forest) / 0.84)" }}>
            {legalAdvocacyClosing}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const GovernmentCollaboration = () => (
  <PageLayout>
    <HeroBanner pageTitle="Get them their rightful benefits" subtitle="Partner with government bodies to implement animal programs" />

    <section
      className="relative overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "#FBF8F2" }}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-52"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--hero-sand) / 0.24) 0%, transparent 100%)",
        }}
      />

      <GovernmentCollaborationContent />
    </section>
    <CTABanner id="government-cta" title="Help Us Build Sustainable Solutions" buttonLabel="Donate Now" />
  </PageLayout>
);

const rightfulBenefitsIntro = [
  "Monitor government programs & execution. Influence policy changes that are pro-animals and birds. Ensure programs are not just on papers but are implemented.",
  "Animal related programs have the lowest implementation rate in India. Even though Animal Birth Control for dogs is a 2-decade old program that was devised as a project that was converted into a law unto itself, municipal bodies either lack budget, expertise or on ground project implementation capabilities leading to failure of the program. There are many such programs applicable for other animals falling flat due to patchy work. There is no strategic or data driven approach to implement any animal programs and this does more damage to humans and animals than help.",
  "This is the exact place where Sahavarthin becomes the right catalyst to bridge the gaps and improve implementation rate.",
];

const rightfulBenefitsPastIntro =
  "We chose BBMP in Bengaluru which is our home base as the testing ground to create a support model that can be further implemented in other districts in Karnataka.";

const rightfulBenefitsInfographic = [
  photoSadhanaMain,
  photoSadhana1,
  photoSadhana2,
  photoSadhana3,
  photoSadhana4,
  photoTime
];

const bbmpMouPoints = [
  "Helped BBMP forge ahead in creating community animal guidelines that creates a behavioural framework for citizens to operate in various roles as feeders, pet parents, educational institutions, RWAs. BBMP became the first municipal body in India to go vocal for animals and caretakers ahead of Goa.",
  "Many municipal bodies followed suit and implemented similar guidelines in other parts of the country.",
  "We conducted workshops for BBMP staff, vendors and even animal caretakers to bring all stakeholders on the same page and have same understanding with regard to animal laws and program implementation.",
  "Created SOPs for the staff as veterinary inspectors had very limited exposure to handle cases beyond ABC & ARV. Their knowledge on animal laws were poor. There was no standard protocol to handle feeder harassment or animal cruelty cases and the same was brought in place.",
  "With curated awareness plan, BBMP once again became the first municipal body in India to conduct flash mobs & street plays to propagate compassion and coexistence.",
  "Pushed BBMP to open a dedicated discussion channel through creation of animal welfare WhatsApp groups by zone to address day to day issues with volunteers to channelize communication and remove middlemen, animosity towards government officials due to lack of transparency and communication.",
  "BBMP also picked up feeding by joining hands with restaurants in using leftover food for dogs. One of a kind project in the country as a pilot.",
  "BBMP picked up rescue efforts as well and assisted in rescuing more than 1000+ dogs that required emergency medical help. Another first as municipalities across the country are rarely focusing their efforts on animal lives improvement.",
  "BBMP also picked up the role of Anti-cruelty inspectors and started filing cases on citizens and RWAs flouting animal laws. This was a long pending order and a demand from animal lovers that was accomplished finally.",
  "Hefty fines on service provider violations for loss of dogs in neutering, death or relocation were implemented. 3 FIRs on ABC vendor was filed by BBMP in a span of 1.5 yrs. Another one of a kind activity.",
];

const rightfulBenefitsPastClosing =
  "Sahavarthin was able to forge an active partnership with BBMP to resolve a lot of conflict cases in RWAs where we have worked on over 50+ cases together and have resolved the issue as per legal framework. This is another first of many accomplishments as hardly any NGOs have worked for implementation of ABC rules to the T on ground.";

const rightfulBenefitsOngoing = [
  "Our work experience with BBMP helped us understand the nitty gritties of government processes, hierarchy and timelines that must be considered for projects.",
  "This enabled us to assist gram panchayats around Bengaluru in implementation of ABC programs in the same way as BBMP but with clear understanding of the demographic and administrative differences as well as challenges in these areas.",
  "We are working with 9+ panchayats as of today – Kannuru, Kothanur, Kaggalipura, Anekal – Chandapura, Mandur, Sarjapura, Avalahalli, Konappana Agrahara, Bandikodigehalli",
];

const rightfulBenefitsUpcoming = [
  "In 2026, Sahavarthin will take lead in working with commissioners of other districts across Karnataka as the key intervener from Karnataka in the SC petition for stray dogs.",
  "Forest encroachment leading to human-wildlife conflict will be another area we will focus on at gram panchayat level.",
];

const GovernmentCollaborationContent = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <div ref={contentRef} className="container-page px-6 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto rounded-[24px] border p-6 md:p-8 lg:p-10"
        style={{
          backgroundColor: "hsl(var(--hero-warm-white) / 0.95)",
          borderColor: "hsl(var(--hero-leaf) / 0.15)",
          boxShadow: "0 24px 64px -38px hsl(var(--hero-forest) / 0.4)",
        }}
      >
        <div className="space-y-6 mb-10">
          {rightfulBenefitsIntro.map((text, index) => (
            <motion.p
              key={text}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.38, delay: 0.06 + index * 0.05 }}
              className="font-hero-body text-[16px] md:text-[17px] leading-[1.85]"
              style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
            >
              {text}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, delay: 0.2 }}
          className="rounded-[22px] border p-6 md:p-8 mb-10"
          style={{
            background: "linear-gradient(180deg, hsl(var(--hero-sand) / 0.22) 0%, hsl(var(--hero-warm-white)) 100%)",
            borderColor: "hsl(var(--hero-leaf) / 0.15)",
          }}
        >
          <p
            className="font-hero-heading text-2xl md:text-[2.1rem] mb-5"
            style={{ color: "hsl(var(--hero-forest))" }}
          >
            Past:
          </p>
          <p
            className="font-hero-body text-[16px] md:text-[17px] leading-[1.8] mb-6"
            style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
          >
            {rightfulBenefitsPastIntro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {rightfulBenefitsInfographic.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border aspect-[4/3] shadow-sm hover:shadow-xl transition-all duration-500"
                style={{
                  borderColor: "hsl(var(--hero-leaf) / 0.15)",
                }}
              >
                <img
                  src={img}
                  alt={`Sahavarthin impact - ${index + 1}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>

          <p className="font-hero-body text-[16px] md:text-[17px] leading-[1.8] mb-4" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
            With BBMP in the last 2 years, through an MoU:
          </p>
          <ul className="space-y-3 pl-5 list-disc mb-5">
            {bbmpMouPoints.map((item) => (
              <li
                key={item}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.75]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="font-hero-body text-[16px] md:text-[17px] leading-[1.8]" style={{ color: "hsl(var(--hero-forest) / 0.8)" }}>
            {rightfulBenefitsPastClosing}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, delay: 0.24 }}
          className="rounded-[22px] border p-6 md:p-8 mb-8"
          style={{
            backgroundColor: "hsl(var(--hero-warm-white) / 0.84)",
            borderColor: "hsl(var(--hero-saffron) / 0.16)",
          }}
        >
          <p className="font-hero-heading text-2xl md:text-[2.1rem] mb-5" style={{ color: "hsl(var(--hero-forest))" }}>
            Ongoing:
          </p>
          <div className="space-y-5">
            {rightfulBenefitsOngoing.map((text) => (
              <p
                key={text}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.8]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {text}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, delay: 0.28 }}
          className="rounded-[20px] border px-6 py-6 md:px-8 md:py-7"
          style={{
            background: "linear-gradient(135deg, hsl(var(--hero-sand) / 0.28), hsl(var(--hero-warm-white)))",
            borderColor: "hsl(var(--hero-saffron) / 0.18)",
          }}
        >
          <p className="font-hero-heading text-2xl md:text-[2rem] mb-5" style={{ color: "hsl(var(--hero-forest))" }}>
            Upcoming:
          </p>
          <div className="space-y-5">
            {rightfulBenefitsUpcoming.map((text) => (
              <p
                key={text}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.8]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {text}
              </p>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const EducationCoexistence = () => (
  <PageLayout>
    <HeroBanner pageTitle="Advocate coexistence" subtitle="Innovate and impart education about bio-diversity and how we can coexist" />

    <section
      className="relative overflow-hidden py-16 md:py-24"
      style={{ backgroundColor: "#FBF8F2" }}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-52"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--hero-sand) / 0.24) 0%, transparent 100%)",
        }}
      />

      <EducationCoexistenceContent />
    </section>
    <CTABanner id="education-cta" title="Foster Coexistence through Education" buttonLabel="Donate Now" />
  </PageLayout>
);

const coexistenceIntro = [
  "Through custom made awareness campaigns and active participation in civic activities to build animals and birds inclusive urban realities. Work with government agencies to help propagate right messaging that can improve life of animals and birds around us.",
  "Advocacy has never been a focused area and advocacy is also animal dependent. There are many NGOs who does animal specific awareness and then these organizations double up as rescue and rehabilitation, hence the work here is limited.",
];

const coexistencePastIntro = [
  "BBMP had not done any awareness regarding stray dog & cattle management in Bengaluru for more than a decade and a half. Their teams were not on social media and there was no set stance from the municipality in man-animal conflict cases. Through our MoU with BBMP, we assisted in creation of:",
];

const coexistencePastPoints = [
  "Curated print media presence with timely articles and press notes going with set message on coexistence and operating within the gambit of law. Educating citizens about various animal related projects and the benefits for common public. More and more citizen groups started coming forward to partner with BBMP on sterilization, vaccination and feeding projects.",
  "Zonal assistant directors got actively involved in awareness campaigns by conducting various workshops for pourakarmikas, RWAs and schools. Sahavarthin was actively involved in designing and distribution of content for sessions held.",
  "BBMP South Zone did a Bakrid – Slaughter per rules campaign with autos involved apart from having very high viewership in 3 flash mobs with over 1500+ crowd in each flash mob. 10+ colleges were covered in awareness campaigns.",
  "BBMP North Zone conducted 15+ school sessions creating awareness on dog bite management and rabies. First zone to implement advisory messages posted on garbage tipper vans about feeding dogs.",
  "BBMP RR Nagar Zone conducted more than 10 events with pourakarmikas, health inspectors and citizen groups at BBMP office regarding BBMP animal welfare programs and Rabies.",
  "BBMP East [Mahadevapura] zone conducted 15+ awareness sessions in RWAs & tech parks, schools and public spaces. 2nd zone to implement advisory messages posted on garbage tipper vans.",
  "All of the above were done apart from the collaborative events with Sahavarthin. This is a huge milestone and achievement for us as BBMP was never so proactive or had done awareness campaigns in full throttle like this.",
  "Social media presence: We assisted BBMP animal husbandry department in content creation & designing, content management at free of cost. This helped in reducing fear mongering and rumours on animal management policies and events taken up by BBMP largely.",
  "More than 75K handouts distributed in various events encouraging compassion for animals. We focused on temples and mosques in festival times to educate about reduction of meat consumption, slaughter ban on camels and cows. Importance of feeding animals. We did similar campaigns in metro stations, bus stands, shopping malls and markets. College students helped us in these activities.",
  "Supported through concept – design and execution of over 50+ street plays & 200+ flash mobs across Bengaluru with BBMP & Brando communications. Public health through animal health campaign was started from here.",
  "25+ Dedicated awareness sessions conducted in RWAs, Hospital, Tech Parks. Custom sessions based on audience like senior citizens group, security guards group, truck drivers group, corporate employees’ groups were conducted.",
  "15+ workshops conducted for feeders, pet parents, officials in various platforms. Legal workshops for BBMP staff through case study, need for coexistence, guidelines to be followed as feeders, community feeding instead of individual feeders, pet management in gated communities and apartments were some of the topics we covered frequently.",
  "Audio clips on feeding dogs’ advisory in garbage vans: Garbage vans have ward level and street level reach and is used for IEC purposes constantly. Dog feeding related message was relayed in 2500 vehicles out of 4000 vehicles with a minimum of 2 days’ relay per week. No municipal body has used this channel of advocacy so far.",
  "Police sessions: Educating police personnel to improve enforcement of animal laws went through multiple format improvements and our partnership with Bengaluru City Police has evolved and has become stronger and stronger in the last 2 years.",
  "Conducted individual sessions for 10+ stations with higher focus on South zone stations where personnel of the complete station were trained.",
  "BBMP – Sahavarthin – BCP cross collaboration and uniform messaging in social media.",
  "SI focused training on past cases, latest advisories in specific stations where we have trouble getting animal related cases addressed.",
  "Advisory handbooks given to Hoysala personnel.",
  "Due to constant shuffle of police personnel, the training is an ongoing process. We now have a dedicated lawyer who coordinates with police across Bengaluru on a real time case by case basis and this has been more successful than other campaigns.",
];

const coexistenceUpcoming = [
  "We have plans to expand our advocacy campaigns to other districts in Karnataka once the stray dogs matter is sorted in the honourable Supreme Court.",
];

const coexistenceImages = [
  photoSadhana6,
  photoSadhana7,
  photoSadhana8,
  photoSadhana9,
  photoCoexistenceEvent,
  photoCoexistencePoster,
];

const EducationCoexistenceContent = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <div ref={contentRef} className="container-page px-6 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto rounded-[24px] border p-6 md:p-8 lg:p-10"
        style={{
          backgroundColor: "hsl(var(--hero-warm-white) / 0.95)",
          borderColor: "hsl(var(--hero-leaf) / 0.15)",
          boxShadow: "0 24px 64px -38px hsl(var(--hero-forest) / 0.4)",
        }}
      >
        <div className="space-y-6 mb-10">
          {coexistenceIntro.map((text, index) => (
            <motion.p
              key={text}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.38, delay: 0.06 + index * 0.05 }}
              className="font-hero-body text-[16px] md:text-[17px] leading-[1.85]"
              style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
            >
              {text}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, delay: 0.2 }}
          className="rounded-[22px] border p-6 md:p-8 mb-8"
          style={{
            background: "linear-gradient(180deg, hsl(var(--hero-sand) / 0.22) 0%, hsl(var(--hero-warm-white)) 100%)",
            borderColor: "hsl(var(--hero-leaf) / 0.15)",
          }}
        >
          <p className="font-hero-heading text-2xl md:text-[2.1rem] mb-5" style={{ color: "hsl(var(--hero-forest))" }}>
            Past:
          </p>
          <div className="space-y-5 mb-5">
            {coexistencePastIntro.map((text) => (
              <p
                key={text}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.8]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {text}
              </p>
            ))}
          </div>
          <ul className="space-y-3 pl-5 list-disc">
            {coexistencePastPoints.map((item) => (
              <li
                key={item}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.75]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {coexistenceImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border aspect-[4/3] shadow-sm hover:shadow-xl transition-all duration-500"
              style={{
                borderColor: "hsl(var(--hero-leaf) / 0.15)",
              }}
            >
              <img
                src={img}
                alt={`Sahavarthin coexistence awareness - ${index + 1}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.42, delay: 0.24 }}
          className="rounded-[20px] border px-6 py-6 md:px-8 md:py-7"
          style={{
            background: "linear-gradient(135deg, hsl(var(--hero-sand) / 0.28), hsl(var(--hero-warm-white)))",
            borderColor: "hsl(var(--hero-saffron) / 0.18)",
          }}
        >
          <p className="font-hero-heading text-2xl md:text-[2rem] mb-5" style={{ color: "hsl(var(--hero-forest))" }}>
            Upcoming:
          </p>
          <div className="space-y-5">
            {coexistenceUpcoming.map((text) => (
              <p
                key={text}
                className="font-hero-body text-[16px] md:text-[17px] leading-[1.8]"
                style={{ color: "hsl(var(--hero-forest) / 0.8)" }}
              >
                {text}
              </p>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
