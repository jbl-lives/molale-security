import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { servicesFancy } from "@/data/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicesFancy.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesFancy.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: service.blurb,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesFancy.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const heroImage = service.heroImg ?? service.img;
  const otherServices = servicesFancy.filter((s) => s.slug !== service.slug);
  const whatsappUrl = `https://wa.me/27838874914?text=${encodeURIComponent(
    `Hi Molale Security, I would like information regarding ${service.title}.`
  )}`;

  return (
    <div className="min-h-screen bg-[#fbfaf7] text-[#17212b] selection:bg-[#c29a50] selection:text-slate-950">
      {/* Editorial Hero */}
      <section className="relative min-h-[420px] md:min-h-[480px] w-full overflow-hidden bg-slate-950 border-b border-white/10 flex items-end">
        <Image
          src={heroImage}
          alt={service.title}
          fill
          className="object-cover opacity-50 transition-transform duration-1000"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/45 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 md:py-20 w-full">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e0c58e] hover:text-white transition-colors mb-6 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Return to All Services
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#c29a50]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e0c58e]">
              {service.tagline}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white max-w-3xl">
            {service.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base md:text-lg text-slate-200 leading-relaxed">
            {service.blurb}
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Detailed Overview & Value Proposition */}
          <div className="lg:col-span-8 space-y-14">
            {/* How We Protect Your Assets */}
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f692b] block">
                How We Protect Your Assets
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
                {service.headline}
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed font-medium">
                {service.introduction}
              </p>
              <div className="space-y-4 pt-1">
                {service.overview.map((paragraph, idx) => (
                  <p key={idx} className="text-base text-slate-600 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Key Capabilities */}
            <div>
              <div className="mb-7">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f692b] block">
                  Key Capabilities
                </span>
                <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
                  What this service delivers
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {service.mainPoints.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-2xl bg-white p-6 md:p-7 border border-[#e4e0d7] shadow-xs"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#b88a35]/15 text-[#8f692b] mb-4">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* How Deployment Works */}
            <div>
              <div className="mb-7">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f692b] block">
                  Step-by-Step Onboarding
                </span>
                <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
                  How we secure your site
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {service.process.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-2xl bg-white p-6 border border-[#e4e0d7] shadow-xs flex flex-col"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-[#e0c58e]">
                        0{index + 1}
                      </span>
                      <h3 className="text-base font-semibold text-slate-900 tracking-tight">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ideal Environments */}
            <div>
              <div className="mb-7">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f692b] block">
                  Where This Service Excels
                </span>
                <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
                  Who we protect
                </h2>
              </div>

              <ul className="grid sm:grid-cols-2 gap-3.5">
                {service.idealFor.map((environment) => (
                  <li
                    key={environment}
                    className="bg-white border border-[#e4e0d7] rounded-xl px-4 py-3.5 flex items-center gap-3"
                  >
                    <Building2 className="h-4 w-4 text-[#b88a35] shrink-0" />
                    <span className="text-sm font-medium text-slate-800">
                      {environment}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Promise / Reassurance Callout */}
            <div className="rounded-2xl bg-white border-l-4 border-[#b88a35] border-y border-r border-[#e4e0d7] p-6 md:p-8 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 shrink-0 rounded-xl bg-slate-900 text-[#e0c58e] flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8f692b]">
                    The Molale Commitment
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-slate-900 tracking-tight">
                    {service.reassurance.title}
                  </h3>
                  <p className="mt-2.5 text-sm md:text-base text-slate-600 leading-relaxed">
                    {service.reassurance.body}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Consultation Panel */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 rounded-2xl bg-slate-950 text-white p-7 md:p-8 border border-[#c29a50]/30 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#c29a50]/10 blur-3xl rounded-full pointer-events-none" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e0c58e] block mb-2">
                Free Confidential Consultation
              </span>
              <h2 className="text-2xl font-semibold text-white tracking-tight">
                Protect Your Assets Today
              </h2>
              <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                Speak with our Klerksdorp operations team for a site assessment or a tailored{" "}
                {service.title} quotation.
              </p>

              {/* Quick Trust Indicators */}
              <ul className="mt-6 pt-6 border-t border-white/10 space-y-3.5 text-xs text-slate-300">
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 text-[#c29a50] shrink-0" />
                  <span>PSIRA-registered company &amp; personnel</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[#c29a50] shrink-0" />
                  <span>24/7 Klerksdorp control room active</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#c29a50] shrink-0" />
                  <span>Serving Klerksdorp, Orkney, Stilfontein &amp; North West</span>
                </li>
              </ul>

              {/* Action Buttons */}
              <div className="mt-7 space-y-3">
                <Link
                  href="/contact"
                  className="flex items-center justify-between w-full px-5 py-3.5 bg-[#c29a50] text-slate-950 font-semibold text-xs uppercase tracking-widest rounded-xl hover:bg-[#d0ad6d] transition-colors shadow-lg group"
                >
                  <span>Request Official Quote</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full px-5 py-3.5 bg-white/5 text-white border border-white/15 font-semibold text-xs uppercase tracking-widest rounded-xl hover:bg-white/10 transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <MessageCircle className="h-4 w-4 text-[#c29a50]" />
                </a>

                <a
                  href="tel:+27184771412"
                  className="flex items-center justify-between w-full px-5 py-3.5 bg-transparent text-slate-200 border border-white/10 font-medium text-xs tracking-wide rounded-xl hover:bg-white/5 hover:text-white transition-colors"
                >
                  <span>Call +27 18 477 1412</span>
                  <PhoneCall className="h-4 w-4 text-[#c29a50]" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Explore Other Divisions */}
      <section className="bg-white border-t border-[#e4e0d7] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f692b]">
                Complete Protection
              </span>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
                Explore Other Divisions
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8f692b] hover:text-slate-900 transition-colors"
            >
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group rounded-2xl bg-[#fbfaf7] border border-[#e4e0d7] p-6 transition-all hover:border-[#b88a35] hover:bg-white hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[#8f692b] transition-colors">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {other.blurb}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8f692b]">
                  <span>Explore Service</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
