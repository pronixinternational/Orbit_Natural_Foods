import { useState } from 'react';
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  QrCode,
  Send,
} from 'lucide-react';
import { ORBIT_CONTACT_INFO } from '../data/exportData';

interface ContactChannelsBlockProps {
  compact?: boolean;
}

export function ContactChannelsBlock({ compact = false }: ContactChannelsBlockProps) {
  const [showQr, setShowQr] = useState(!compact);

  return (
    <div className="space-y-4">
      {/* Ballia Office Location Card + Google Maps Link */}
      <div className="p-4 rounded-xl bg-[#071128] border border-[#1E7A55]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold text-white flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#F2C464] shrink-0" />
            <span>{ORBIT_CONTACT_INFO.balliaTitle}</span>
          </p>
          <p className="text-xs text-[#F5F2EB]/78 pl-5">
            {ORBIT_CONTACT_INFO.balliaAddress}
          </p>
        </div>

        <a
          href={ORBIT_CONTACT_INFO.balliaMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3.5 py-2 rounded-full bg-[#1E7A55]/25 hover:bg-[#1E7A55]/45 border border-[#48A97B]/50 text-[11px] font-semibold text-[#D6F5E5] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
        >
          <span>Open Google Maps</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Direct Action Links: WhatsApp, Telegram & Export Email */}
      <div className="grid sm:grid-cols-3 gap-2.5">
        <a
          href={ORBIT_CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-xl bg-[#0B291E] hover:bg-[#123B2B] border border-[#25D366]/45 flex items-center gap-2.5 text-xs text-white transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold leading-tight">WhatsApp Trade Desk</p>
            <p className="font-mono text-[11px] text-[#B8F2CE] truncate">
              {ORBIT_CONTACT_INFO.whatsappDisplay}
            </p>
          </div>
        </a>

        <a
          href={ORBIT_CONTACT_INFO.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-xl bg-[#0B1E36] hover:bg-[#122D4F] border border-[#38BDF8]/45 flex items-center gap-2.5 text-xs text-white transition-colors"
        >
          <Send className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold leading-tight">Telegram Trade Desk</p>
            <p className="font-mono text-[11px] text-[#BAE6FD] truncate">
              {ORBIT_CONTACT_INFO.telegramDisplay}
            </p>
          </div>
        </a>

        <a
          href={`mailto:${ORBIT_CONTACT_INFO.email}`}
          className="p-3 rounded-xl bg-[#071128] hover:bg-[#0D1A3A] border border-[#F2C464]/35 flex items-center gap-2.5 text-xs text-white transition-colors"
        >
          <Mail className="w-4 h-4 text-[#F2C464] shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold leading-tight">Official Export Email</p>
            <p className="text-[11px] text-[#F4D38B] truncate">
              {ORBIT_CONTACT_INFO.email}
            </p>
          </div>
        </a>
      </div>

      {/* Toggleable Scannable WhatsApp & Telegram QR Codes */}
      <div>
        <button
          type="button"
          onClick={() => setShowQr((v) => !v)}
          className="text-[11px] font-medium text-[#F4D38B] hover:text-white flex items-center gap-1.5 cursor-pointer"
        >
          <QrCode className="w-3.5 h-3.5" />
          <span>
            {showQr
              ? 'Hide WhatsApp & Telegram QR Codes'
              : 'Show WhatsApp & Telegram Scan QR Codes'}
          </span>
        </button>

        {showQr && (
          <div className="mt-3 grid grid-cols-2 gap-3 max-w-md">
            <a
              href={ORBIT_CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-[#050C1D] border border-[#25D366]/35 hover:border-[#25D366] text-center transition-colors group"
            >
              <div className="rounded-xl overflow-hidden bg-white p-1.5 mx-auto w-28 h-28 sm:w-32 sm:h-32">
                <img
                  src={ORBIT_CONTACT_INFO.whatsappQrPath}
                  alt="Scan WhatsApp QR code for +91 87951 85507"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-[11px] font-semibold text-[#25D366] mt-2">
                WhatsApp Direct
              </p>
              <p className="font-mono text-[10px] text-[#F5F2EB]/75">
                {ORBIT_CONTACT_INFO.whatsappDisplay}
              </p>
            </a>

            <a
              href={ORBIT_CONTACT_INFO.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-[#050C1D] border border-[#38BDF8]/35 hover:border-[#38BDF8] text-center transition-colors group"
            >
              <div className="rounded-xl overflow-hidden bg-white p-1.5 mx-auto w-28 h-28 sm:w-32 sm:h-32">
                <img
                  src={ORBIT_CONTACT_INFO.telegramQrPath}
                  alt="Scan Telegram QR code for +91 87951 85507"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-[11px] font-semibold text-[#38BDF8] mt-2">
                Telegram Direct
              </p>
              <p className="font-mono text-[10px] text-[#F5F2EB]/75">
                {ORBIT_CONTACT_INFO.telegramDisplay}
              </p>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
