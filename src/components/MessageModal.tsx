import { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquare, Send, X } from 'lucide-react';
import { formatBengaliDate } from '../utils/format';

export interface StoreMessage {
  id: string;
  senderName: string;
  phone: string;
  subject: string;
  body: string;
  createdAt: string;
}

interface MessageModalProps {
  isOpen: boolean;
  messages: StoreMessage[];
  onClose: () => void;
  onSendMessage: (msg: Omit<StoreMessage, 'id' | 'createdAt'>) => void;
}

export function MessageModal({
  isOpen,
  messages,
  onClose,
  onSendMessage,
}: MessageModalProps) {
  const [senderName, setSenderName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('পণ্য বা সাইজ সম্পর্কে জিজ্ঞাসা');
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (senderName.trim().length < 2) {
      setError('অনুগ্রহ করে আপনার নাম লিখুন।');
      return;
    }
    if (phone.trim().length < 6) {
      setError('সঠিক মোবাইল নম্বর বা ইমেইল দিন।');
      return;
    }
    if (body.trim().length < 5) {
      setError('অনুগ্রহ করে আপনার বার্তা বা মেসেজ লিখুন।');
      return;
    }

    onSendMessage({
      senderName: senderName.trim(),
      phone: phone.trim(),
      subject,
      body: body.trim(),
    });
    setBody('');
    setSentSuccess(true);
    window.setTimeout(() => setSentSuccess(false), 3500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="message-modal-title"
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-[#E6E4DE] bg-[#F8F7F4] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6E4DE] bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-[#1B4332]" />
            <h2 id="message-modal-title" className="font-display text-lg font-bold text-[#1C1B18]">
              হাসান স্টোরে মেসেজ পাঠান
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E6E4DE] text-[#1C1B18] hover:bg-[#F2F0EA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          <p className="text-xs leading-relaxed text-[#52524E]">
            গাইবান্ধা, ঢাকা বা সারাদেশে ডেলিভারি, শার্ট-প্যান্টের সাইজ কিংবা পাইকারি অর্ডার সম্পর্কে
            সরাসরি আমাদের মেসেজ পাঠাতে পারেন।
          </p>

          {sentSuccess && (
            <div className="flex items-center gap-2.5 rounded-lg border border-[#C6DFCF] bg-[#EDF5F0] px-4 py-3 text-xs font-medium text-[#1B4332]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>আপনার মেসেজ সফলভাবে পাঠানো হয়েছে। শীঘ্রই আমাদের প্রতিনিধি যোগাযোগ করবেন।</span>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-[#E5B4B4] bg-[#FDF2F2] px-4 py-2.5 text-xs font-medium text-[#9B2C2C]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="msg-name" className="block text-xs font-semibold text-[#1C1B18]">
                  আপনার নাম *
                </label>
                <input
                  id="msg-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="যেমন: হাসান"
                  className="h-10 w-full rounded-lg border border-[#D8D5CD] bg-white px-3 text-sm text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="msg-phone" className="block text-xs font-semibold text-[#1C1B18]">
                  মোবাইল নম্বর *
                </label>
                <input
                  id="msg-phone"
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="h-10 w-full rounded-lg border border-[#D8D5CD] bg-white px-3 text-sm tabular-nums text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="msg-subject" className="block text-xs font-semibold text-[#1C1B18]">
                বিষয়
              </label>
              <select
                id="msg-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#D8D5CD] bg-white px-3 text-sm text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
              >
                <option value="পণ্য বা সাইজ সম্পর্কে জিজ্ঞাসা">পণ্য বা সাইজ সম্পর্কে জিজ্ঞাসা</option>
                <option value="গাইবান্ধা / হোম ডেলিভারি তথ্য">গাইবান্ধা / হোম ডেলিভারি তথ্য</option>
                <option value="অর্ডার ও পেমেন্ট সহায়তা">অর্ডার ও পেমেন্ট সহায়তা</option>
                <option value="কাস্টম বা পাইকারি অর্ডার">কাস্টম বা পাইকারি অর্ডার</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="msg-body" className="block text-xs font-semibold text-[#1C1B18]">
                আপনার মেসেজ *
              </label>
              <textarea
                id="msg-body"
                rows={3}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="আপনার প্রশ্ন বা বার্তা এখানে লিখুন..."
                className="w-full rounded-lg border border-[#D8D5CD] bg-white p-3 text-sm text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143326]"
            >
              <Send className="h-4 w-4" />
              <span>মেসেজ পাঠান</span>
            </button>
          </form>

          {messages.length > 0 && (
            <div className="space-y-3 border-t border-[#E6E4DE] pt-4">
              <h3 className="text-xs font-semibold text-[#1C1B18]">আপনার পাঠানো মেসেজ</h3>
              <div className="space-y-2.5">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-lg border border-[#E6E4DE] bg-white p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 text-[#52524E]">
                      <span className="font-semibold text-[#1C1B18]">{m.subject}</span>
                      <span>{formatBengaliDate(m.createdAt)}</span>
                    </div>
                    <p className="mt-1.5 text-[#1C1B18]">{m.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
