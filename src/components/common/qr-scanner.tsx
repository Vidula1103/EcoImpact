'use client';

import { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import type { QrCodeSuccessCallback, QrCodeErrorCallback, Html5QrcodeResult } from 'html5-qrcode';

interface QrScannerProps {
  onScanSuccess: (decodedText: string, result: Html5QrcodeResult) => void;
  onScanFailure: QrCodeErrorCallback;
}

const QrScanner: React.FC<QrScannerProps> = ({ onScanSuccess, onScanFailure }) => {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    // Ensure this runs only once on mount
    if (!scannerRef.current) {
      const scanner = new Html5QrcodeScanner(
        'qr-scanner-region',
        {
          fps: 10,
          qrbox: {
            width: 250,
            height: 250,
          },
          rememberLastUsedCamera: true,
          supportedScanTypes: [0], // 0 corresponds to SCAN_TYPE_CAMERA
        },
        /* verbose= */ false
      );

      scanner.render(onScanSuccess, onScanFailure);
      scannerRef.current = scanner;
    }

    // Cleanup function to stop the scanner when the component unmounts
    return () => {
      if (scannerRef.current) {
        // Using a try-catch block to handle potential errors on cleanup,
        // for example, if the scanner element is already gone.
        scannerRef.current.clear().catch((error) => {
          // console.error("Failed to clear html5QrcodeScanner.", error);
        });
        scannerRef.current = null;
      }
    };
  }, [onScanSuccess, onScanFailure]);

  return <div id="qr-scanner-region" className="w-full"></div>;
};

export default QrScanner;
