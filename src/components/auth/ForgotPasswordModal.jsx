import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import Modal from '../common/Modal';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordModal({ isOpen, onClose }) {
  const [resetEmail, setResetEmail] = useState('');
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleClose = () => {
    setError('');
    setResetSent(false);
    setResetEmail('');
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = resetEmail.trim();
    if (!trimmed) {
      setError('Email address is required.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setResetSent(true);
    setTimeout(() => {
      handleClose();
    }, 1800);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Reset Account Password"
      subtitle="Demo password recovery interface (no email server connected)"
      maxWidth="max-w-md"
    >
      {resetSent ? (
        <div className="flex flex-col items-center py-4 text-center">
          <CheckCircle2 className="h-10 w-10 text-[#21C995]" />
          <p className="mt-3 text-sm font-medium text-white">
            Demo recovery instructions simulated.
          </p>
          <p className="mt-1 text-xs text-[#9298AC]">
            In production, the FastAPI SMTP service dispatches a signed reset link.
          </p>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">
              Registered SOC Email
            </label>
            <input
              type="email"
              value={resetEmail}
              onChange={(e) => {
                setResetEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="name@cyberrazor.local"
              className={`w-full rounded-lg border bg-[#191F30] px-3.5 py-2.5 text-sm text-white focus:outline-none ${
                error ? 'border-[#F05268]' : 'border-white/10 focus:border-[#3988FF]'
              }`}
            />
            {error && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F05268]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {error}
              </p>
            )}
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-[#9298AC] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
            >
              Send Reset Link
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
