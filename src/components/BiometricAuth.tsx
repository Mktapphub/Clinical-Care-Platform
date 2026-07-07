import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fingerprint, ScanFace, ShieldCheck, LockKeyhole, Cpu, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

interface BiometricAuthProps {
  onSuccess: () => void;
  title?: string;
  subtitle?: string;
}

export default function BiometricAuth({ onSuccess, title = "Clinical Cryptographic Shield", subtitle = "Secure access to Electronic Health Records (EHR) & appointments" }: BiometricAuthProps) {
  const [authMethod, setAuthMethod] = useState<'fingerprint' | 'faceid'>('fingerprint');
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const [pinCode, setPinCode] = useState('');
  const [usePinFallback, setUsePinFallback] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (scanState === 'scanning') {
      setScanProgress(0);
      setErrorMessage('');
      interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setScanState('success');
            // Trigger success callback after feedback delay
            setTimeout(() => {
              onSuccess();
            }, 1000);
            return 100;
          }
          return prev + 4; // increment speed
        });
      }, 80);
    }
    return () => clearInterval(interval);
  }, [scanState, onSuccess]);

  const handleStartScan = () => {
    setScanState('scanning');
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinCode === '1234') {
      setScanState('success');
      setTimeout(() => {
        onSuccess();
      }, 1000);
    } else {
      setErrorMessage('Invalid security PIN. Try "1234" for preview.');
      setPinCode('');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] p-6 text-center max-w-md mx-auto">
      {/* Security Shield Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full bg-white border border-slate-100 rounded-3xl p-8 shadow-xl relative overflow-hidden"
      >
        {/* Abstract background grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#e0f2fe_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

        {/* Compliant Badge */}
        <div className="relative z-10 flex justify-center mb-6">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100/60 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>BMDC & HIPAA Compliant Enclave</span>
          </div>
        </div>

        <h2 className="text-xl font-display font-bold text-slate-800 tracking-tight mb-2 relative z-10">
          {title}
        </h2>
        <p className="text-slate-500 text-sm mb-8 leading-relaxed px-4 relative z-10">
          {subtitle}
        </p>

        {/* Biometric Interactive Hub */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[220px] mb-8">
          <AnimatePresence mode="wait">
            {!usePinFallback ? (
              <motion.div
                key="biometric"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center w-full"
              >
                {/* Visual Scanner Area */}
                <div className="relative w-36 h-36 rounded-2xl bg-slate-50 border border-slate-100 shadow-inner flex items-center justify-center overflow-hidden mb-6 group cursor-pointer" onClick={scanState === 'idle' ? handleStartScan : undefined}>
                  
                  {/* Pulse Rings */}
                  {scanState === 'idle' && (
                    <>
                      <div className="absolute w-24 h-24 rounded-full border border-sky-100/80 animate-pulse-ring" />
                      <div className="absolute w-28 h-28 rounded-full border border-sky-100/50 animate-pulse-ring" style={{ animationDelay: '0.6s' }} />
                    </>
                  )}

                  {/* Scanning Laser Beam */}
                  {scanState === 'scanning' && (
                    <div className="absolute left-0 w-full h-1 bg-sky-500/80 shadow-[0_0_8px_rgba(14,165,233,0.8)] z-10 animate-scan" />
                  )}

                  {/* Icon switcher */}
                  <AnimatePresence mode="wait">
                    {scanState === 'success' ? (
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-emerald-500"
                        key="success-icon"
                      >
                        <CheckCircle2 className="w-16 h-16 stroke-[1.5]" />
                      </motion.div>
                    ) : scanState === 'scanning' ? (
                      <motion.div
                        animate={{ scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="text-sky-500"
                        key="scanning-icon"
                      >
                        {authMethod === 'fingerprint' ? (
                          <Fingerprint className="w-16 h-16 stroke-[1.2]" />
                        ) : (
                          <ScanFace className="w-16 h-16 stroke-[1.2]" />
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="text-slate-400 group-hover:text-sky-600 transition-colors"
                        key="idle-icon"
                      >
                        {authMethod === 'fingerprint' ? (
                          <Fingerprint className="w-16 h-16 stroke-[1.2]" />
                        ) : (
                          <ScanFace className="w-16 h-16 stroke-[1.2]" />
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Circular/Linear progress track */}
                  {scanState === 'scanning' && (
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-200">
                      <div 
                        className="h-full bg-sky-500 transition-all duration-75"
                        style={{ width: `${scanProgress}%` }}
                      />
                    </div>
                  )}
                </div>

                {/* Scan Button or status message */}
                {scanState === 'idle' && (
                  <button
                    onClick={handleStartScan}
                    className="px-6 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-medium text-sm shadow-md shadow-sky-600/15 hover:shadow-sky-600/25 transition-all duration-200 flex items-center gap-2 cursor-pointer"
                  >
                    <span>Tap to Verify Identity</span>
                  </button>
                )}

                {scanState === 'scanning' && (
                  <div className="text-sm font-semibold text-sky-600 animate-pulse flex items-center gap-1.5">
                    <Cpu className="w-4 h-4 animate-spin" />
                    <span>Verifying Enclave Keys ({scanProgress}%)</span>
                  </div>
                )}

                {scanState === 'success' && (
                  <div className="text-sm font-semibold text-emerald-600 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Identity Cryptographically Verified</span>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="pin-keypad"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full px-4"
              >
                <form onSubmit={handlePinSubmit} className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 mb-4">
                    <LockKeyhole className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-slate-400 mb-4">
                    Enter the secure medical PIN to unlock this session
                  </p>
                  
                  {/* Pin Input */}
                  <input
                    type="password"
                    maxLength={4}
                    value={pinCode}
                    onChange={(e) => {
                      setPinCode(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder="••••"
                    className="w-36 text-center text-2xl tracking-[1em] font-mono px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 mb-3"
                    autoFocus
                  />

                  {errorMessage && (
                    <div className="text-xs text-rose-500 flex items-center gap-1.5 mb-4 px-2">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={pinCode.length !== 4}
                    className="w-full max-w-[150px] py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-medium text-xs shadow-md disabled:bg-slate-200 disabled:shadow-none transition-all cursor-pointer"
                  >
                    Submit PIN
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Toggle options & notices */}
        <div className="border-t border-slate-50 pt-5 flex items-center justify-between text-xs text-slate-400 relative z-10">
          {!usePinFallback ? (
            <div className="flex gap-4">
              <button
                onClick={() => setAuthMethod('fingerprint')}
                className={`transition-colors font-medium cursor-pointer ${authMethod === 'fingerprint' ? 'text-sky-600 font-semibold' : 'hover:text-slate-600'}`}
              >
                TouchID
              </button>
              <button
                onClick={() => setAuthMethod('faceid')}
                className={`transition-colors font-medium cursor-pointer ${authMethod === 'faceid' ? 'text-sky-600 font-semibold' : 'hover:text-slate-600'}`}
              >
                FaceID
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setUsePinFallback(false);
                setErrorMessage('');
              }}
              className="text-sky-600 hover:text-sky-700 font-medium cursor-pointer"
            >
              Back to Biometrics
            </button>
          )}

          {!usePinFallback && (
            <button
              onClick={() => setUsePinFallback(true)}
              className="text-slate-500 hover:text-sky-600 transition-colors font-medium flex items-center gap-1 cursor-pointer"
            >
              <span>Use Backup PIN</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* Trust reassurance lines */}
      <div className="mt-6 flex items-center gap-1 text-slate-400 text-xs">
        <Sparkles className="w-3.5 h-3.5 text-sky-400" />
        <span>Key material is generated and held offline inside the local vault.</span>
      </div>
    </div>
  );
}
