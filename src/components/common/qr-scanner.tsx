'use client';

import { useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import type { QrCodeSuccessCallback, QrCodeErrorCallback } from 'html5-qrcode';

interface QrScannerProps {
  onScanSuccess: QrCodeSuccessCallback;
  onScanFailure: QrCodeErrorCallback;
}

const QrScanner: React.FC<QrScannerProps> = ({ onScanSuccess, onScanFailure }) => {
  useEffect(() => {
    // The regionId 'qr-scanner-region' must match the div id below
    const scanner = new Html5QrcodeScanner(
      'qr-scanner-region',
      {
        fps: 10,
        qrbox: {
          width: 250,
          height: 250,
        },
        rememberLastUsedCamera: true,
        // This is the key change: it tells the scanner what to support.
        // By only specifying camera, it skips the file option.
        supportedScanTypes: [0], // 0 corresponds to SCAN_TYPE_CAMERA
      },
      /* verbose= */ false
    );

    scanner.render(onScanSuccess, onScanFailure);

    // Cleanup function to stop the scanner when the component unmounts
    return () => {
        // Using a try-catch block to handle potential errors on cleanup,
        // for example, if the scanner element is already gone.
        try {
            scanner.clear();
        } catch (error) {
            // console.error("Failed to clear html5QrcodeScanner.", error);
        }
    };
  }, [onScanSuccess, onScanFailure]);

  return <div id="qr-scanner-region" className="w-full"></div>;
};

export default QrScanner;
