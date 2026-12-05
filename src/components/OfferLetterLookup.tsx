import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Building2,
  Mail,
  Phone,
  Calendar,
  FileText,
  ShieldCheck,
  Image as ImageIcon,
} from 'lucide-react';

const DEFAULT_API_BASE_URL = 'https://offer-letter-app.onrender.com';
const DEFAULT_COMPANY_ID = '6b07df921eea00daa8257a36';
const PUBLIC_OFFERS_PATH = '/api/v1/public/offers';

export interface OfferCompany {
  _id?: string;
  name?: string;
  email?: string;
  phone?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export interface OfferData {
  _id: string;
  reference: string;
  status: string;
  company?: OfferCompany;
  file?: OfferFile;
  notes?: string;
  createdAt?: string;
}

interface OfferApiResponse {
  success: boolean;
  message?: string;
  data?: OfferData;
  errors?: unknown[];
}

interface OfferLetterLookupProps {
  companyId?: string;
  apiBaseUrl?: string;
}

type DocumentType = 'pdf' | 'image' | 'unknown';

function detectDocumentType(url?: string, format?: string): DocumentType {
  const normalizedFormat = (format || '').trim().toLowerCase();
  const cleanPath = (url || '').split(/[?#]/)[0].trim().toLowerCase();

  if (normalizedFormat === 'pdf' || cleanPath.endsWith('.pdf')) {
    return 'pdf';
  }

  const imageExtensions = ['png', 'jpg', 'jpeg', 'webp'];
  if (
    imageExtensions.includes(normalizedFormat) ||
    imageExtensions.some((ext) => cleanPath.endsWith(`.${ext}`))
  ) {
    return 'image';
  }

  return 'unknown';
}

function getStatusBadgeClasses(status?: string): string {
  const normalized = (status || '').trim().toLowerCase();
  switch (normalized) {
    case 'approved':
      return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    case 'sent':
      return 'bg-[#C25737]/20 text-[#F29C82] border-[#C25737]/40';
    case 'draft':
      return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    default:
      return 'bg-neutral-800 text-neutral-300 border-neutral-700';
  }
}

function formatIssueDate(isoDate?: string): string {
  if (!isoDate) return 'Unavailable';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'Unavailable';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

async function fetchOfferJson(
  queryString: string,
  customBaseUrl?: string
): Promise<{ status: number; ok: boolean; payload: OfferApiResponse | null }> {
  const proxyUrl = `${PUBLIC_OFFERS_PATH}?${queryString}`;
  const directUrl = `${customBaseUrl || DEFAULT_API_BASE_URL}${PUBLIC_OFFERS_PATH}?${queryString}`;

  const tryRequest = async (url: string) => {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { isJson: false as const, status: response.status, ok: response.ok, payload: null };
    }
    const payload = (await response.json()) as OfferApiResponse;
    return { isJson: true as const, status: response.status, ok: response.ok, payload };
  };

  if (customBaseUrl) {
    try {
      const direct = await tryRequest(directUrl);
      if (direct.isJson) return direct;
    } catch {
      // Fall back to same-origin proxy if direct request is blocked by CORS
    }
    const proxied = await tryRequest(proxyUrl);
    return proxied;
  }

  try {
    const proxied = await tryRequest(proxyUrl);
    if (proxied.isJson) {
      return proxied;
    }
  } catch {
    // Fall through to direct API call
  }

  const direct = await tryRequest(directUrl);
  return direct;
}

export const OfferLetterLookup: React.FC<OfferLetterLookupProps> = ({
  companyId = DEFAULT_COMPANY_ID,
  apiBaseUrl,
}) => {
  const [referenceInput, setReferenceInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [offer, setOffer] = useState<OfferData | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalized = e.target.value.replace(/^\s+/, '').toUpperCase();
    setReferenceInput(normalized);
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleInputBlur = () => {
    setReferenceInput((prev) => prev.trim().toUpperCase());
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedReference = referenceInput.trim().toUpperCase();
    setReferenceInput(cleanedReference);

    if (!cleanedReference) {
      setOffer(null);
      setErrorMessage('Please enter an offer letter reference number to verify.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setOffer(null);

    try {
      const params = new URLSearchParams({
        companyId,
        reference: cleanedReference,
      });

      const { ok, status, payload } = await fetchOfferJson(
        params.toString(),
        apiBaseUrl
      );

      if (!ok || !payload?.success || !payload.data) {
        const message =
          payload?.message ||
          (status === 404 || status === 400
            ? 'Offer not found. Please check your reference number and try again.'
            : 'Unable to verify the offer letter at this time.');
        setErrorMessage(message);
        return;
      }

      setOffer(payload.data);
    } catch {
      setErrorMessage(
        'Unable to reach the verification service right now. Please try again shortly.'
      );
    } finally {
      setLoading(false);
    }
  };

  const docType = detectDocumentType(offer?.file?.url, offer?.file?.format);

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Executive Cadence Charcoal & Paprika Card Container */}
      <div className="rounded-xl bg-[#111215] border border-neutral-800 shadow-2xl overflow-hidden text-[#FBF9F5]">
        {/* Top Header + Centered Search Bar */}
        <div className="px-6 py-10 sm:px-12 sm:py-14 bg-gradient-to-b from-[#181A1E] to-[#111215] border-b border-neutral-800">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C25737]/10 border border-[#C25737]/30 text-[#C25737] text-xs font-mono font-bold tracking-[0.16em] uppercase">
              <ShieldCheck className="w-4 h-4 text-[#C25737] shrink-0" />
              <span>Official Document Verification</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-white">
              Offer Letter Verification &amp; Document Lookup
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-light">
              Enter your official offer letter reference number below to confirm authenticity and view your issued employment document.
            </p>
          </div>

          {/* Search Form */}
          <form
            onSubmit={handleVerify}
            className="mt-8 max-w-2xl mx-auto"
            noValidate
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-lg bg-[#181A1E] border border-neutral-700/80 shadow-lg focus-within:border-[#C25737] focus-within:ring-2 focus-within:ring-[#C25737]/20 transition-all">
              <div className="relative flex-1 flex items-center">
                <Search className="w-5 h-5 text-neutral-400 ml-3 shrink-0 pointer-events-none" />
                <input
                  type="text"
                  value={referenceInput}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  placeholder="Enter Offer Reference Number"
                  aria-label="Offer Letter Reference Number"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent px-3 py-3 text-sm sm:text-base font-mono tracking-wider uppercase text-white placeholder:normal-case placeholder:font-sans placeholder:tracking-normal placeholder:text-neutral-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#C25737] hover:bg-[#AA4729] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0 shadow-md"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify Reference</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Error Alert Banner */}
          {errorMessage && (
            <div
              role="alert"
              className="mt-6 max-w-2xl mx-auto flex items-start gap-3 p-4 rounded-lg bg-[#C25737]/10 border border-[#C25737]/40 text-[#FBF9F5]"
            >
              <AlertCircle className="w-5 h-5 text-[#C25737] shrink-0 mt-0.5" />
              <div className="text-sm leading-relaxed text-left">
                <p className="font-semibold text-white">
                  Verification Unsuccessful
                </p>
                <p className="text-neutral-300 mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="px-6 py-16 text-center space-y-4 bg-[#111215]">
            <div className="w-12 h-12 rounded-full bg-[#C25737]/15 border border-[#C25737]/30 flex items-center justify-center mx-auto">
              <Loader2 className="w-6 h-6 text-[#C25737] animate-spin" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-white">
                Checking Official Registry...
              </p>
              <p className="text-xs text-neutral-400">
                Validating offer reference and retrieving attached document.
              </p>
            </div>
          </div>
        )}

        {/* Result Card */}
        {!loading && offer && (
          <div className="p-6 sm:p-10 space-y-8 bg-[#111215]">
            {/* Verified Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                      Verified Official Offer
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadgeClasses(
                        offer.status
                      )}`}
                    >
                      {offer.status}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-mono tracking-wide text-white mt-1">
                    {offer.reference}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#181A1E] border border-neutral-800 text-sm text-neutral-300 self-start md:self-auto">
                <Calendar className="w-4 h-4 text-[#C25737] shrink-0" />
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block">
                    Issue Date
                  </span>
                  <span className="font-semibold text-white">
                    {formatIssueDate(offer.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Company & Record Metadata */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-lg bg-[#181A1E] border border-neutral-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#C25737]">
                  <Building2 className="w-4 h-4 shrink-0" />
                  <span>Issuing Organization</span>
                </div>
                <div className="text-lg font-bold font-display text-white">
                  {offer.company?.name || 'Cadence Foods Inc.'}
                </div>
                <div className="space-y-1.5 text-sm text-neutral-300">
                  {offer.company?.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-neutral-500 shrink-0" />
                      <span>{offer.company.email}</span>
                    </div>
                  )}
                  {offer.company?.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-neutral-500 shrink-0" />
                      <span>{offer.company.phone}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 rounded-lg bg-[#181A1E] border border-neutral-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Verification Summary</span>
                </div>
                <div className="space-y-2 text-sm text-neutral-300">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-neutral-400">Reference Code</span>
                    <span className="font-mono font-semibold text-white">
                      {offer.reference}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-neutral-400">Record Status</span>
                    <span className="font-semibold text-white">{offer.status}</span>
                  </div>
                  {offer.notes && (
                    <div className="pt-2 border-t border-neutral-800 text-xs text-neutral-300">
                      <span className="text-neutral-500 font-mono uppercase tracking-wider block mb-0.5">
                        Record Note
                      </span>
                      <span>{offer.notes}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Embedded Document Preview (No Download Button, No PDF Offer Filename) */}
            {offer.file?.url && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                  {docType === 'image' ? (
                    <ImageIcon className="w-4 h-4 text-[#C25737]" />
                  ) : (
                    <FileText className="w-4 h-4 text-[#C25737]" />
                  )}
                  <span>Official Document Preview</span>
                </div>

                {docType === 'pdf' && (
                  <div className="rounded-xl overflow-hidden bg-[#181A1E] border border-neutral-800 shadow-inner">
                    <iframe
                      src={offer.file.url}
                      title="Official Offer Document"
                      className="w-full h-[600px] rounded-xl border border-neutral-800 bg-white"
                    />
                  </div>
                )}

                {docType === 'image' && (
                  <div className="p-4 rounded-xl bg-[#181A1E] border border-neutral-800">
                    <img
                      src={offer.file.url}
                      alt="Offer Document"
                      className="max-h-[600px] object-contain mx-auto rounded-xl shadow"
                    />
                  </div>
                )}

                {docType === 'unknown' && (
                  <div className="p-6 rounded-xl bg-[#181A1E] border border-neutral-800 text-center text-sm text-neutral-400">
                    Inline preview is available only for PDF and image documents.
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
