import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface OTPVerificationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onVerify: (otp: string) => Promise<boolean>;
  isLoading?: boolean;
  currentMonth: string;
}

export default function OTPVerificationDialog({
  isOpen,
  onClose,
  onVerify,
  isLoading = false,
  currentMonth
}: OTPVerificationDialogProps) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async () => {
    if (!otp.trim()) {
      setError('Please enter the OTP');
      return;
    }

    setIsVerifying(true);
    setError('');

    try {
      const isValid = await onVerify(otp);
      if (!isValid) {
        setError('Invalid OTP. Please check and try again.');
        setOtp('');
      }
    } catch (err) {
      setError('An error occurred while verifying the OTP. Please try again.');
      console.error('OTP verification error:', err);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleClose = () => {
    setOtp('');
    setError('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="w-[90vw] max-w-md sm:w-full">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">Verify Your Attendance</DialogTitle>
          <DialogDescription className="font-paragraph text-base">
            Please enter the OTP provided at the {currentMonth} General Assembly meeting to complete your attendance registration.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div>
            <Label htmlFor="otp" className="font-paragraph text-foreground mb-2 block">
              One-Time Password (OTP) *
            </Label>
            <Input
              id="otp"
              type="text"
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.toUpperCase());
                setError('');
              }}
              placeholder="Enter OTP"
              disabled={isVerifying || isLoading}
              className="font-paragraph text-center text-lg tracking-widest"
              maxLength={10}
              autoFocus
            />
            <p className="font-paragraph text-sm text-foreground/60 mt-2">
              The OTP was provided to you at the General Assembly meeting.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 p-3 rounded-lg flex gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="font-paragraph text-sm text-red-700">{error}</p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isVerifying || isLoading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleVerify}
              disabled={isVerifying || isLoading || !otp.trim()}
              className="flex-1 bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90"
            >
              {isVerifying || isLoading ? 'Verifying...' : 'Verify OTP'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
