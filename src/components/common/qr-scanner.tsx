
'use client';

import { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner, Html5QrcodeScanType } from 'html5-qrcode';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CameraOff } from 'lucide-react';

interface QrScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanFailure?: (error: string) => void;
}

const QrScanner: React.FC<QrScannerProps> = ({ onScanSuccess, onScanFailure }) => {
  const scannerRef = useRef<HTMLDivElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(track => track.stop()); // Stop the stream immediately, Html5Qrcode will request it again
        setHasCameraPermission(true);
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use the scanner.',
        });
      }
    };

    getCameraPermission();
  }, [toast]);

  useEffect(() => {
    if (hasCameraPermission && scannerRef.current && !scannerRef.current.hasChildNodes()) {
      const scanner = new Html5QrcodeScanner(
        scannerRef.current.id,
        {
          fps: 10,
          qrbox: { width: 300, height: 300 }, // Increased size
          rememberLastUsedCamera: true,
          supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
          videoConstraints: {
            facingMode: 'environment',
          },
        },
        false // verbose
      );

      scanner.render(onScanSuccess, onScanFailure);

      // Cleanup function to stop the scanner
      return () => {
        if (scannerRef.current && scanner.getState() !== 1 /* NOT_STARTED */) {
            scanner.clear().catch(error => {
                console.error("Failed to clear html5-qrcode-scanner. ", error);
            });
        }
      };
    }
  }, [hasCameraPermission, onScanSuccess, onScanFailure]);
  
  if (hasCameraPermission === false) {
    return (
        <Alert variant="destructive">
            <CameraOff className="h-4 w-4" />
            <AlertTitle>No Camera Access</AlertTitle>
            <AlertDescription>
                Camera access is required to scan a QR code. Please grant permission in your browser settings.
            </AlertDescription>
        </Alert>
    );
  }

  // A div with a specific ID for the scanner to attach to
  return <div id="qr-code-full-region" ref={scannerRef} className="w-full"></div>;
};

export default QrScanner;
