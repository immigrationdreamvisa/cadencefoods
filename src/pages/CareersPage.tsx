import React, { useState } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  ShieldCheck,
  HeartHandshake,
  TrendingUp,
  Award,
  ArrowRight,
  CheckCircle2,
  X,
  Send,
  FileCheck2,
} from 'lucide-react';
import { PageId } from '../types';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CADENCE_ASSETS } from '../constants/companyAssets';
import { OfferLetterLookup } from '../components/OfferLetterLookup';

interface CareersPageProps {
  onNavigate: (page: PageId, category?: string, notes?: string) => void;
}

interface JobOpening {
  id: string;
  title: string;
  department:
    | 'Production & Operations'
    | 'Quality Assurance'
    | 'Supply Chain & Logistics'
    | 'Engineering & Maintenance';
  type: string;
  location: string;
  summary: string;
  requirements: string[];
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'qa-specialist',
    title: 'Food Safety & Quality Assurance Specialist',
    department: 'Quality Assurance',
    type: 'Full-Time · Day Shift',
    location: 'Toronto, ON (M6N 2V7)',
    summary:
      'Lead daily HACCP monitoring, GFSI audit readiness, pre-operational sanitation checks, and batch lot-release documentation across our blending and filling lines.',
    requirements: [
      '2+ years QA experience in a GFSI/SQF/BRC food manufacturing environment',
      'Strong knowledge of CFIA regulations, allergen control, and CCP verification',
      'B.Sc. in Food Science, Microbiology, or equivalent certification',
    ],
  },
  {
    id: 'line-operator',
    title: 'Automated Filling & Packaging Line Operator',
    department: 'Production & Operations',
    type: 'Full-Time · Day / Afternoon',
    location: 'Toronto, ON (M6N 2V7)',
    summary:
      'Operate high-speed liquid filling, capping, labeling, and pouch-sealing machinery while maintaining strict GMP standards and changeover efficiency.',
    requirements: [
      '1+ year operating commercial food packaging or bottling equipment',
      'Comfort with routine sanitation, line changeovers, and weight/seal QA checks',
      'Ability to lift up to 25 kg safely in a fast-paced plant setting',
    ],
  },
  {
    id: 'maintenance-tech',
    title: 'Industrial Maintenance & Packaging Technician',
    department: 'Engineering & Maintenance',
    type: 'Full-Time · Day Shift',
    location: 'Toronto, ON (M6N 2V7)',
    summary:
      'Maintain, troubleshoot, and optimize stainless-steel kettles, pneumatic fillers, conveyors, and thermal processing equipment to minimize unplanned downtime.',
    requirements: [
      'Millwright (433A) or equivalent industrial mechanical/electrical background',
      'Experience with pneumatic valves, PLCs, VFDs, and washdown-rated machinery',
      'Preventative maintenance scheduling experience in food or beverage plants',
    ],
  },
  {
    id: 'warehouse-coordinator',
    title: 'Receiving, Cold-Chain & Inventory Coordinator',
    department: 'Supply Chain & Logistics',
    type: 'Full-Time · Day Shift',
    location: 'Toronto, ON (M6N 2V7)',
    summary:
      'Coordinate 53ft trailer dock receiving, lot-tracked raw ingredient staging, temperature-controlled storage compliance, and outbound palletized shipments.',
    requirements: [
      'Valid forklift/reach truck certification and dock safety experience',
      'Familiarity with FIFO/FEFO inventory rotation and lot traceability systems',
      'Strong attention to BOL accuracy and carrier scheduling',
    ],
  },
  {
    id: 'culinary-scale-lead',
    title: 'Culinary R&D & Commercial Scale-Up Technologist',
    department: 'Production & Operations',
    type: 'Full-Time · Day Shift',
    location: 'Toronto, ON (M6N 2V7)',
    summary:
      'Partner directly with local food founders to translate kitchen-batch sauces, condiments, and prepared foods into repeatable commercial kettle formulations.',
    requirements: [
      'Culinary or Food Science background with commercial batch scaling experience',
      'Understanding of pH, water activity, thermal hold times, and shelf-life validation',
      'Collaborative communication skills with founder-led CPG brands',
    ],
  },
];

const DEPARTMENTS = [
  'All',
  'Production & Operations',
  'Quality Assurance',
  'Supply Chain & Logistics',
  'Engineering & Maintenance',
] as const;

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate }) => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [applicationError, setApplicationError] = useState<string | null>(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const filteredJobs =
    selectedDepartment === 'All'
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((job) => job.department === selectedDepartment);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openApplyModal = (job: JobOpening) => {
    setActiveJob(job);
    setApplicationError(null);
    setApplicationSubmitted(false);
  };

  const closeApplyModal = () => {
    setActiveJob(null);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantNote('');
    setApplicationError(null);
    setApplicationSubmitted(false);
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim()) {
      setApplicationError('Please enter your full name.');
      return;
    }
    if (!applicantEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail)) {
      setApplicationError('Please enter a valid email address.');
      return;
    }
    if (!applicantNote.trim()) {
      setApplicationError('Please share a brief summary of your relevant experience.');
      return;
    }
    setApplicationError(null);
    setApplicationSubmitted(true);
  };

  return (
    <div className="pt-28 pb-0 bg-[#FBF9F5] text-[#181A1E]">
      {/* Careers Hero Header */}
      <section className="py-16 sm:py-24 border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#C25737] uppercase">
                  CAREERS AT CADENCE FOODS
                </span>
                <span className="h-[1px] w-12 bg-[#C25737]" />
                <span className="text-xs font-mono text-[#5C554E] uppercase">
                  TORONTO, ONTARIO
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-[#111215] leading-[1.02] text-balance">
                CRAFTING QUALITY AT COMMERCIAL SCALE.
              </h1>

              <p className="text-lg sm:text-xl text-[#5A544D] font-light leading-relaxed max-w-2xl">
                Join our Toronto manufacturing, food safety, and culinary scale-up team. Every shift at Cadence Foods helps independent local food makers reach grocery shelves across North America.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => scrollToSection('open-roles')}
                  className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#C25737] hover:bg-[#AA4729] transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>VIEW OPEN ROLES</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('offer-verification')}
                  className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#181A1E] bg-[#F3EFE8] hover:bg-[#EBE5DC] border border-[#D1CAC0] transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <FileCheck2 className="w-4 h-4 text-[#C25737]" />
                  <span>VERIFY OFFER LETTER</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#DED7CD] overflow-hidden shadow-lg bg-[#111215]">
                <ImageWithFallback
                  src={CADENCE_ASSETS.productionLine}
                  alt="Cadence Foods production team and filling facility in Toronto"
                  fallbackVariant="copacking"
                  aspectClassName="aspect-4/3"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workplace Pillars & Benefits */}
      <section className="py-16 sm:py-24 bg-[#F3EFE8] border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#C25737] uppercase block mb-3">
              WHY CADENCE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-display text-[#111215]">
              A Modern Facility Built Around People &amp; Precision.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-[#FBF9F5] border border-[#E5E0D8] space-y-3">
              <ShieldCheck className="w-6 h-6 text-[#C25737]" />
              <h3 className="text-lg font-bold font-display text-[#111215]">
                Safety-First Plant
              </h3>
              <p className="text-sm text-[#5C554E] leading-relaxed">
                Clean, modern GFSI-benchmarked environment with rigorous ergonomic, sanitation, and workplace safety standards.
              </p>
            </div>

            <div className="p-6 bg-[#FBF9F5] border border-[#E5E0D8] space-y-3">
              <HeartHandshake className="w-6 h-6 text-[#C25737]" />
              <h3 className="text-lg font-bold font-display text-[#111215]">
                Comprehensive Benefits
              </h3>
              <p className="text-sm text-[#5C554E] leading-relaxed">
                Competitive hourly and salaried compensation, extended health &amp; dental coverage, and paid onboarding training.
              </p>
            </div>

            <div className="p-6 bg-[#FBF9F5] border border-[#E5E0D8] space-y-3">
              <TrendingUp className="w-6 h-6 text-[#C25737]" />
              <h3 className="text-lg font-bold font-display text-[#111215]">
                Skills &amp; Career Growth
              </h3>
              <p className="text-sm text-[#5C554E] leading-relaxed">
                Cross-training across automated filling lines, HACCP quality systems, and commercial culinary scale-up operations.
              </p>
            </div>

            <div className="p-6 bg-[#FBF9F5] border border-[#E5E0D8] space-y-3">
              <Award className="w-6 h-6 text-[#C25737]" />
              <h3 className="text-lg font-bold font-display text-[#111215]">
                Purpose-Driven Work
              </h3>
              <p className="text-sm text-[#5C554E] leading-relaxed">
                Direct impact supporting Ontario Made food entrepreneurs and local agricultural supply chains.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="open-roles" className="py-20 sm:py-28 bg-[#FBF9F5] border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#C25737] uppercase block">
                OPEN OPPORTUNITIES
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-display text-[#111215]">
                Current Openings in Toronto.
              </h2>
              <p className="text-base text-[#5A544D]">
                Filter by department to explore open positions at our M6N 2V7 manufacturing facility.
              </p>
            </div>

            <div className="text-xs font-mono text-[#5C554E]">
              SHOWING <span className="font-bold text-[#111215]">{filteredJobs.length}</span> OF{' '}
              <span className="font-bold text-[#111215]">{JOB_OPENINGS.length}</span> ROLES
            </div>
          </div>

          {/* Department Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {DEPARTMENTS.map((dept) => {
              const isSelected = selectedDepartment === dept;
              return (
                <button
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#181A1E] text-white border-[#181A1E]'
                      : 'bg-white text-[#5A544D] border-[#D1CAC0] hover:border-[#181A1E] hover:text-[#181A1E]'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          {/* Job Cards */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="p-6 sm:p-8 bg-white border border-[#E5E0D8] hover:border-[#C25737] transition-colors shadow-xs"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="space-y-3 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                      <span className="px-2.5 py-1 bg-[#F3EFE8] text-[#C25737] font-bold uppercase tracking-wider border border-[#E5E0D8]">
                        {job.department}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#5C554E]">
                        <Clock className="w-3.5 h-3.5 text-[#C25737]" />
                        {job.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#5C554E]">
                        <MapPin className="w-3.5 h-3.5 text-[#C25737]" />
                        {job.location}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold font-display text-[#111215]">
                      {job.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#5A544D] leading-relaxed">
                      {job.summary}
                    </p>

                    <ul className="pt-2 space-y-1.5">
                      {job.requirements.map((req, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#4A453E]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C25737] shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
                    <button
                      onClick={() => openApplyModal(job)}
                      className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#181A1E] hover:bg-[#C25737] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>APPLY FOR ROLE</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* General Talent Pool CTA */}
          <div className="mt-10 p-6 sm:p-8 bg-[#F3EFE8] border border-[#E5E0D8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold font-display text-[#111215]">
                Don&apos;t see the exact role you&apos;re looking for?
              </h3>
              <p className="text-sm text-[#5A544D]">
                We&apos;re always eager to meet experienced food manufacturing operators, QA specialists, and sanitation leads.
              </p>
            </div>
            <button
              onClick={() =>
                onNavigate(
                  'contact',
                  'General Partnership',
                  'General career application / talent pool inquiry for Cadence Foods Toronto.'
                )
              }
              className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#181A1E] border border-[#181A1E] hover:bg-[#181A1E] hover:text-white transition-colors cursor-pointer shrink-0"
            >
              SUBMIT GENERAL INQUIRY
            </button>
          </div>
        </div>
      </section>

      {/* Offer Letter Verification & Document Lookup Section */}
      <section
        id="offer-verification"
        className="py-20 sm:py-28 bg-[#F3EFE8] border-b border-[#E5E0D8] text-[#181A1E]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#C25737] uppercase block">
              CANDIDATE PORTAL · DOCUMENT AUTHENTICATION
            </span>
            <p className="text-sm sm:text-base text-[#5A544D]">
              Received an employment offer? Verify your official offer letter status and preview your issued document directly below.
            </p>
          </div>

          <OfferLetterLookup />
        </div>
      </section>

      {/* Application Modal */}
      {activeJob && (
        <div
          className="fixed inset-0 z-50 bg-[#111215]/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
        >
          <div className="w-full max-w-xl bg-[#FBF9F5] border border-[#DED7CD] shadow-2xl p-6 sm:p-8 relative text-[#181A1E] max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeApplyModal}
              aria-label="Close application modal"
              className="absolute top-5 right-5 p-1.5 text-[#5C554E] hover:text-[#111215] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {applicationSubmitted ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-14 h-14 bg-emerald-500/15 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3
                  id="apply-modal-title"
                  className="text-2xl font-bold font-display text-[#111215]"
                >
                  Application Received
                </h3>
                <p className="text-sm text-[#5A544D] leading-relaxed max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-[#111215]">{applicantName}</span>. Your application for{' '}
                  <span className="font-semibold text-[#111215]">{activeJob.title}</span> has been recorded for our Toronto HR and Operations team.
                </p>
                <button
                  onClick={closeApplyModal}
                  className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#181A1E] hover:bg-[#C25737] transition-colors cursor-pointer"
                >
                  RETURN TO CAREERS
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplicationSubmit} className="space-y-5">
                <div className="pr-8">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C25737] block mb-1">
                    {activeJob.department}
                  </span>
                  <h3
                    id="apply-modal-title"
                    className="text-2xl font-bold font-display text-[#111215]"
                  >
                    Apply: {activeJob.title}
                  </h3>
                  <p className="text-xs text-[#5C554E] mt-1">
                    {activeJob.type} · {activeJob.location}
                  </p>
                </div>

                {applicationError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-700">
                    {applicationError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#181A1E] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D1CAC0] focus:border-[#C25737] text-sm focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#181A1E] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D1CAC0] focus:border-[#C25737] text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#181A1E] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+1 (416) 000-0000"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D1CAC0] focus:border-[#C25737] text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#181A1E] mb-1.5">
                    Relevant Experience &amp; Certifications *
                  </label>
                  <textarea
                    rows={4}
                    value={applicantNote}
                    onChange={(e) => setApplicantNote(e.target.value)}
                    placeholder="Briefly describe your food manufacturing, QA, logistics, or technical background..."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D1CAC0] focus:border-[#C25737] text-sm focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeApplyModal}
                    className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#5A544D] hover:text-[#111215] cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#C25737] hover:bg-[#AA4729] transition-colors cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>SUBMIT APPLICATION</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
