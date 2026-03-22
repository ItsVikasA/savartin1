import { useState } from "react";
import { Mail, Phone, ShieldCheck, Upload } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import HeroBanner from "@/components/sections/HeroBanner";

const queryOptions = [
  "Feeder Harassment",
  "Pet Ban",
  "Dogs Or Cats Relocated",
  "Cow Related Issue",
  "Legal Advice Needed",
  "Harassed By RWA",
  "Awareness Session Request",
  "Media",
  "Other",
];

const fieldClassName =
  "w-full rounded-[18px] border px-4 py-3.5 font-hero-body text-sm outline-none transition-colors duration-200 placeholder:text-[hsl(var(--hero-forest)/0.42)] focus:border-[hsl(var(--hero-leaf)/0.32)]";

const ContactPage = () => {
  const [approachedOtherNgo, setApproachedOtherNgo] = useState("No");

  return (
    <PageLayout>
      <HeroBanner
        pageTitle="Contact Us"
        subtitle="Please share the details below so Sahavarthin can review your request and get back to you for further assistance."
      />

      <section
        className="relative overflow-hidden py-16 md:py-24"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--hero-warm-white)) 0%, hsl(var(--hero-sand) / 0.16) 50%, hsl(var(--hero-warm-white)) 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute left-0 top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-sand) / 0.48) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute right-0 top-[34rem] h-80 w-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--hero-leaf) / 0.12) 0%, transparent 70%)" }}
        />

        <div className="container-page px-6 md:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
              <div
                className="rounded-[30px] border p-7 md:p-9"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.92)",
                  borderColor: "hsl(var(--hero-leaf) / 0.14)",
                  boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.34)",
                }}
              >
                <p
                  className="mb-4 font-hero-body text-xs uppercase tracking-[0.32em]"
                  style={{ color: "hsl(var(--hero-leaf))" }}
                >
                  Contact Form Guidance
                </p>
                <h2
                  className="mb-6 font-hero-heading text-4xl leading-[0.98] md:text-[3.35rem]"
                  style={{ color: "hsl(var(--hero-forest))" }}
                >
                  Thank you for
                  <br />
                  contacting
                  <br />
                  Sahavarthin.
                </h2>
                <p
                  className="mb-5 font-hero-body text-[16px] leading-[1.85] md:text-[17px]"
                  style={{ color: "hsl(var(--hero-forest) / 0.78)" }}
                >
                  Please fill the following details for us to get back to you for further
                  assistance.
                </p>

                <div
                  className="rounded-[24px] border border-l-[6px] p-6 md:p-7"
                  style={{
                    backgroundColor: "hsl(var(--hero-sand) / 0.38)",
                    borderColor: "hsl(var(--hero-leaf) / 0.12)",
                    borderLeftColor: "hsl(var(--hero-saffron))",
                    boxShadow: "0 22px 50px -32px hsl(var(--hero-forest) / 0.25)",
                  }}
                >
                  <p
                    className="mb-4 font-hero-body text-sm font-bold uppercase tracking-[0.28em]"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    Important Note
                  </p>
                  <p
                    className="font-hero-body text-[15px] leading-[1.85] md:text-[16px]"
                    style={{ color: "hsl(var(--hero-forest) / 0.9)" }}
                  >
                    We do not handle cruelty cases beyond Karnataka as of now. We also
                    don’t address rescue, adoption or ABC cases. Once we pick the case,
                    we do not appreciate any other NGO or activist working on the same
                    case at the same time. This is because the case will fall flat if
                    handled poorly.
                  </p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    { icon: Mail, label: "Email", value: "contact@sahavarthin.org" },
                    { icon: Phone, label: "Helpline", value: "9535475235" },
                    { icon: ShieldCheck, label: "Jurisdiction", value: "Karnataka Focused Support" },
                    { icon: Upload, label: "Documents", value: "Attach supporting proof if available" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="rounded-[20px] border px-4 py-4"
                      style={{
                        backgroundColor: "hsl(var(--hero-warm-white) / 0.82)",
                        borderColor: "hsl(var(--hero-leaf) / 0.12)",
                      }}
                    >
                      <Icon className="mb-3 h-4 w-4 text-[hsl(var(--hero-leaf))]" />
                      <p
                        className="mb-1 font-hero-body text-[10px] uppercase tracking-[0.24em]"
                        style={{ color: "hsl(var(--hero-forest) / 0.56)" }}
                      >
                        {label}
                      </p>
                      <p className="font-hero-body text-sm leading-6" style={{ color: "hsl(var(--hero-forest) / 0.82)" }}>
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <form
                className="rounded-[30px] border p-7 md:p-9"
                style={{
                  backgroundColor: "hsl(var(--hero-warm-white) / 0.94)",
                  borderColor: "hsl(var(--hero-leaf) / 0.14)",
                  boxShadow: "0 28px 70px -44px hsl(var(--hero-forest) / 0.34)",
                }}
              >
                <div className="mb-6">
                  <p
                    className="mb-2 font-hero-body text-xs uppercase tracking-[0.32em]"
                    style={{ color: "hsl(var(--hero-leaf))" }}
                  >
                    Assistance Request
                  </p>
                  <h3
                    className="font-hero-heading text-3xl leading-[1.02] md:text-[2.6rem]"
                    style={{ color: "hsl(var(--hero-forest))" }}
                  >
                    Contact Form
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      Full Name *
                    </span>
                    <input
                      className={fieldClassName}
                      style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                      type="text"
                      placeholder="Full Name"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      Email ID *
                    </span>
                    <input
                      className={fieldClassName}
                      style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                      type="email"
                      placeholder="Email ID"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      Phone Number *
                    </span>
                    <input
                      className={fieldClassName}
                      style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                      type="text"
                      placeholder="Phone Number"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      State *
                    </span>
                    <input
                      className={fieldClassName}
                      style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                      type="text"
                      placeholder="State"
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      Address *
                    </span>
                    <input
                      className={fieldClassName}
                      style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                      type="text"
                      placeholder="Address"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      District *
                    </span>
                    <input
                      className={fieldClassName}
                      style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                      type="text"
                      placeholder="District"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      Type Of Query
                    </span>
                    <select
                      className={fieldClassName}
                      style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select Query Type
                      </option>
                      {queryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="block md:col-span-2">
                    <span className="mb-3 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      Have You Approached Any Other NGO Before Approaching Us?
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {["Yes", "No"].map((option) => (
                        <label
                          key={option}
                          className="inline-flex items-center gap-2 rounded-full border px-4 py-2"
                          style={{
                            borderColor: "hsl(var(--hero-leaf) / 0.14)",
                            backgroundColor:
                              approachedOtherNgo === option
                                ? "hsl(var(--hero-sand) / 0.26)"
                                : "hsl(var(--hero-warm-white) / 0.78)",
                            color: "hsl(var(--hero-forest))",
                          }}
                        >
                          <input
                            type="radio"
                            name="otherNgo"
                            value={option}
                            checked={approachedOtherNgo === option}
                            onChange={(e) => setApproachedOtherNgo(e.target.value)}
                            className="h-4 w-4 accent-[hsl(var(--hero-leaf))]"
                          />
                          <span className="font-hero-body text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {approachedOtherNgo === "Yes" && (
                    <label className="block md:col-span-2">
                      <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                        If Yes, What Was Their Resolution & Why You Need Our Help?
                      </span>
                      <textarea
                        className={`${fieldClassName} min-h-[132px] resize-y`}
                        style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                        placeholder="Share the resolution given earlier and why you need Sahavarthin's help."
                      />
                    </label>
                  )}

                  <div className="block md:col-span-2">
                    <span className="mb-3 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      If Required - Police Complaint To Be Filed
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {["Yes, I Am Ok", "No I Can’t"].map((option) => (
                        <label
                          key={option}
                          className="inline-flex items-center gap-2 rounded-full border px-4 py-2"
                          style={{
                            borderColor: "hsl(var(--hero-leaf) / 0.14)",
                            backgroundColor: "hsl(var(--hero-warm-white) / 0.78)",
                            color: "hsl(var(--hero-forest))",
                          }}
                        >
                          <input
                            type="radio"
                            name="policeComplaint"
                            value={option}
                            className="h-4 w-4 accent-[hsl(var(--hero-leaf))]"
                          />
                          <span className="font-hero-body text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <label className="block md:col-span-2">
                    <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      Details Of The Issue Faced *
                    </span>
                    <textarea
                      className={`${fieldClassName} min-h-[168px] resize-y`}
                      style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                      placeholder="Please describe the issue clearly with timeline, location, people involved, and current status."
                    />
                  </label>

                  <label className="block md:col-span-2">
                    <span className="mb-2 block font-hero-body text-sm" style={{ color: "hsl(var(--hero-forest))" }}>
                      Attach Supporting Documents If Any
                    </span>
                    <input
                      className={`${fieldClassName} file:mr-4 file:rounded-full file:border-0 file:px-4 file:py-2 file:text-sm`}
                      style={{ borderColor: "hsl(var(--hero-leaf) / 0.14)", backgroundColor: "hsl(var(--hero-warm-white) / 0.84)" }}
                      type="file"
                      multiple
                    />
                  </label>
                </div>

                <div
                  className="mt-6 rounded-[22px] border p-5"
                  style={{
                    backgroundColor: "hsl(var(--hero-sand) / 0.18)",
                    borderColor: "hsl(var(--hero-leaf) / 0.12)",
                  }}
                >
                  <p
                    className="mb-2 font-hero-body text-xs uppercase tracking-[0.24em]"
                    style={{ color: "hsl(var(--hero-leaf))" }}
                  >
                    Data Privacy Disclaimer
                  </p>
                  <p
                    className="font-hero-body text-sm leading-7"
                    style={{ color: "hsl(var(--hero-forest) / 0.76)" }}
                  >
                    The information and documents shared through this form will be used
                    only for case review, communication, and support assessment. Please
                    do not upload irrelevant personal data. By submitting this form, you
                    confirm that the information shared is accurate to the best of your
                    knowledge and that you consent to Sahavarthin reviewing it for
                    assistance purposes.
                  </p>
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex rounded-full px-7 py-3 font-hero-body text-sm font-semibold tracking-[0.06em] transition-transform duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "hsl(var(--hero-leaf))",
                    color: "hsl(var(--hero-warm-white))",
                    boxShadow: "0 16px 34px -20px hsl(var(--hero-forest) / 0.5)",
                  }}
                >
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ContactPage;
