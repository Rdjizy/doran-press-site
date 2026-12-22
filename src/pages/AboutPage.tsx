import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Mail, ShieldCheck } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { Reveal } from '../components/Reveal';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FAF8F3]">
      <section className="paper-grain border-b border-[#0F3D2E]/12 py-14 sm:py-18 lg:py-22">
        <div className="editorial-container max-w-4xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B54708]">
            Independent Digital Publishing
          </span>
          <h1 className="display-product mt-3 text-[#0F3D2E]">
            Built to be used, not just read.
          </h1>
          <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.7] text-[#202624]">
            {STORE_CONFIG.brandName} publishes calm, tactile field guides, playbooks, and printable operational toolkits for small-business owners, independent operators, and focused learners. Every edition pairs clear editorial writing with working files—spreadsheets, checklists, SOP cards, and scripts—you can put into service the same afternoon.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="editorial-container max-w-5xl space-y-16">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="border-t-2 border-[#0F3D2E] pt-5">
                <BookOpen className="h-5 w-5 text-[#E0641A]" aria-hidden="true" />
                <h2 className="mt-3 font-serif text-[21px] font-bold text-[#0F3D2E]">
                  No Filler Pages
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4F5955]">
                  We skip padded anecdotes and giant blank journal boxes. Every page earns its ink with concrete frameworks, diagrams, or printable worksheets.
                </p>
              </div>
              <div className="border-t-2 border-[#0F3D2E] pt-5">
                <ShieldCheck className="h-5 w-5 text-[#E0641A]" aria-hidden="true" />
                <h2 className="mt-3 font-serif text-[21px] font-bold text-[#0F3D2E]">
                  Honest Boundaries
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4F5955]">
                  We cite public data cleanly, avoid income or exam guarantees, and state clearly what requires qualified legal, tax, or professional review.
                </p>
              </div>
              <div className="border-t-2 border-[#0F3D2E] pt-5">
                <Check className="h-5 w-5 text-[#E0641A]" aria-hidden="true" />
                <h2 className="mt-3 font-serif text-[21px] font-bold text-[#0F3D2E]">
                  Owned Locally
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4F5955]">
                  Buy once, download the real PDF, Excel, Word, and text files to your own computer, and keep them forever—no recurring membership portal required.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Licensing Guide */}
          <Reveal>
            <div id="licensing" className="scroll-mt-24">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B54708]">
                Usage Rights
              </p>
              <h2 className="display-section mt-2 text-[#0F3D2E]">
                Licensing Guide
              </h2>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="card-tactile rounded-[8px] p-6">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F3D2E]">
                    Business &amp; Ops Editions
                  </span>
                  <h3 className="mt-2 font-serif text-[22px] font-bold text-[#0F3D2E]">
                    Single-Business License
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14.5px] text-[#202624]">
                    <li className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                      <span>Read and print worksheets for internal team use within one business.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                      <span>Adapt all prompts, scripts, SOP cards, and spreadsheets directly in your operations.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#4F5955]" aria-hidden="true" />
                      <span className="text-[#4F5955]">No reselling, redistributing, or packaging inside a competing commercial product.</span>
                    </li>
                  </ul>
                </div>

                <div className="card-tactile rounded-[8px] p-6">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B54708]">
                    Study &amp; Focus Editions
                  </span>
                  <h3 className="mt-2 font-serif text-[22px] font-bold text-[#0F3D2E]">
                    Personal Use License
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14.5px] text-[#202624]">
                    <li className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                      <span>Print unlimited copies for your own classes, exams, or personal study desk.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                      <span>Import PDFs into GoodNotes, Notability, or your personal tablet app.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#4F5955]" aria-hidden="true" />
                      <span className="text-[#4F5955]">No public file sharing, classroom redistribution, or commercial resale.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact & Support */}
          <Reveal>
            <div className="rounded-[10px] border border-[#09261C] bg-gradient-to-br from-[#0F3D2E] to-[#09261C] p-7 text-[#FAF8F3] shadow-[0_20px_42px_-16px_rgba(9,38,28,0.4)] sm:p-9">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFAD70]">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reader Support</span>
                  </div>
                  <h2 className="mt-2 font-serif text-[26px] font-bold text-[#FAF8F3]">
                    Questions about an edition or download?
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#CFE0D9]">
                    Reach our desk directly at{' '}
                    <a
                      href={`mailto:${STORE_CONFIG.supportEmail}`}
                      className="font-medium text-[#FFAD70] underline underline-offset-4 hover:text-white"
                    >
                      {STORE_CONFIG.supportEmail}
                    </a>{' '}
                    for file assistance, licensing inquiries, or bulk team requests.
                  </p>
                </div>

                <Link
                  to="/#catalog"
                  className="btn-orange-cta group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-md px-6 text-[14.5px] font-semibold whitespace-nowrap"
                >
                  <span>Browse Catalog</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
