import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  ArrowUpRight,
  Send,
} from "lucide-react";
import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "washenal55@gmail.com",
    href: "mailto:washenal55@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+94 78 778 0589",
    href: "tel:+94787780589",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kadawatha, Gampaha",
    href: null,
  },
];

interface MailFormData {
  senderName: string;
  senderEmail: string;
  text: string;
}

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/adithyashenal?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BhWE8ucKMSS29K8L0o8pl1w%3D%3D",
    textColor: "text-blue-600",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/AdithyaShenal",
    textColor: "text-base-content",
  },
];

const ContactSection = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<MailFormData>();
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const submitHandler = async (data: MailFormData) => {
    const time = new Date().toLocaleString();

    try {
      const result = await emailjs.send(
        "service_l5nn9a4", // SERVICE ID
        "template_jv62b3q", // TEMPLATE ID
        {
          senderName: data.senderName,
          email: data.senderEmail,
          text: data.text,
          time: time,
        },
        "xJdi_Tc_dP_vV3BrA",
      );

      console.log("Email sent:", result.text);
      setStatus("sent");
      reset();
    } catch (error) {
      console.error("Email error:", error);
      setStatus("error");
    }
  };

  return (
    <section className="bg-base-200 py-16 px-4">
      <div className="mx-auto w-full max-w-6xl" id="contact">
        {/* ─── SECTION HEADING ─── */}
        <SectionHeading
          preHeading="Get in Touch"
          heading_1="Let's"
          heading_2="Connect"
          subTitle="Have a project in mind or want to collaborate? Feel free to reach
            out — I'd love to hear from you."
        />

        {/* ─── MAIN GRID ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* ════════════ LEFT COLUMN (2/5) ════════════ */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* ── info card ── */}

            <div className="relative bg-base-200/60 border border-blue-500/40 rounded-2xl overflow-hidden">
              <div className="relative z-10 p-5 flex flex-col gap-4">
                {/* tiny badge */}
                <span className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full w-fit mb-3">
                  <span className="size-1.5 rounded-full bg-blue-400 animate-pulse" />
                  Available
                </span>

                {/* info rows */}
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="flex items-start gap-4 group/row py-2.5  last:border-0">
                      {/* icon shell */}
                      <div
                        className="
                          mt-0.5 
                          size-8 
                          rounded-lg 
                          bg-base-300/60 
                          border 
                          border-base-content/8 
                          flex 
                          items-center 
                          justify-center 
                          shrink-0 
                          group-hover/row:border-blue-500/30 
                          group-hover/row:bg-blue-500/10 
                          transition-colors 
                          duration-200"
                      >
                        <Icon className="size-3.5 group-hover/row:text-blue-400 transition-colors duration-200" />
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold uppercase tracking-wide text-base-content/50">
                          {item.label}
                        </p>
                        <p className="text-sm font-medium truncate">
                          {item.value}
                        </p>
                      </div>

                      {item.href && (
                        <ArrowUpRight className="size-3.5 text-base-content/60 ml-auto mt-1 opacity-0 group-hover/row:opacity-100 group-hover/row:text-blue-400 transition-all duration-200" />
                      )}
                    </div>
                  );

                  return item.href ? (
                    <a key={item.label} href={item.href} className="group/row">
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>
            </div>

            {/* ── social pills ── */}
            <div className="bg-base-200/40 border border-blue-500/40 rounded-xl p-4">
              <span className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full w-fit mb-3">
                <span className="size-1.5 rounded-full bg-blue-400 animate-pulse" />
                Follow me
              </span>
              <div className="flex gap-4">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className={`
                        group 
                        flex 
                        items-center 
                        bg-base-300/50 
                        border 
                        ${s.textColor}
                        border-base-content/10 
                        hover:border-blue-500/30 
                        hover:bg-blue-500/10 
                        font-semibold 
                        p-4 
                        rounded-full 
                        transition-all 
                        duration-200
                        `}
                    >
                      <Icon className="size-6" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ════════════ RIGHT COLUMN – FORM (3/5) ════════════ */}
          <div className="lg:col-span-3">
            <div className="relative bg-base-200/60 border border-blue-500/40 rounded-2xl overflow-hidden h-full">
              <div className="relative z-10 p-5 sm:p-7 flex flex-col gap-5 h-full">
                <div>
                  <h3 className="text-base text-base-content/80 font-bold tracking-tight">
                    Send a Message
                  </h3>
                </div>

                {/* ── status banner ── */}
                {status !== "idle" && (
                  <div
                    role="status"
                    className={`rounded-lg px-4 py-2.5 text-xs font-semibold border ${
                      status === "sent"
                        ? "bg-green-500/10 border-green-500/25 text-green-600"
                        : "bg-red-500/10 border-red-500/25 text-red-600"
                    }`}
                  >
                    {status === "sent"
                      ? "Message sent successfully! I'll get back to you soon."
                      : "Something went wrong. Please try again or email me directly."}
                  </div>
                )}

                {/* ── form ── */}
                <form
                  className="flex flex-col gap-4 flex-1"
                  onSubmit={handleSubmit(submitHandler)}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="f-senderName" className="text-xs text-base-content/60 font-semibold uppercase tracking-wide">
                        Name
                      </label>
                      <input
                        id="f-senderName"
                        {...register("senderName")}
                        type="text"
                        placeholder="Adithya Shenal"
                        required
                        className="
                            w-full bg-base-300/50 border border-base-content/10
                            text-sm text-base-content placeholder-base-content/30
                            rounded-lg px-3.5 py-2.5
                            focus:outline-none focus:border-blue-500/40 focus:bg-base-300/70
                            transition-colors duration-200
                          "
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="f-senderEmail" className="text-xs text-base-content/60 font-semibold uppercase tracking-wide">
                        Email
                      </label>
                      <input
                        id="f-senderEmail"
                        {...register("senderEmail")}
                        type="email"
                        placeholder="example@gmail.com"
                        required
                        className="
                            w-full bg-base-300/50 border border-base-content/10
                            text-sm text-base-content placeholder-base-content/30
                            rounded-lg px-3.5 py-2.5
                            focus:outline-none focus:border-blue-500/40 focus:bg-base-300/70
                            transition-colors duration-200
                          "
                      />
                    </div>
                  </div>

                  {/* message */}
                  <div className="flex flex-col gap-1.5 flex-1">
                    <label htmlFor="f-text" className="text-xs text-base-content/60 font-semibold uppercase tracking-wide">
                      Message
                    </label>
                    <textarea
                      id="f-text"
                        {...register("text")}
                      placeholder="Tell me about your project or idea..."
                      required
                      rows={3}
                      className="
                        w-full flex-1 bg-base-300/50 border border-base-content/10
                        text-sm text-base-content/80 placeholder-base-content/30
                        rounded-lg px-3.5 py-2.5 resize-none
                        focus:outline-none focus:border-blue-500/40 focus:bg-base-300/70
                        transition-colors duration-200
                      "
                    />
                  </div>

                  {/* submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="
                      inline-flex items-center justify-center gap-2
                      bg-blue-500 hover:bg-blue-400 disabled:opacity-60 disabled:cursor-not-allowed
                      text-white text-sm font-semibold
                      px-6 py-2.5 rounded-full
                      shadow-md shadow-blue-500/25 hover:shadow-blue-500/40
                      transition-all duration-200 hover:-translate-y-0.5
                      self-start
                    "
                  >
                    <Send className="size-4" />
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
