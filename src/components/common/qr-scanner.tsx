
'use client';

import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode, Html5QrcodeScannerState } from 'html5-qrcode';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CameraOff } from 'lucide-react';

interface QrScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanFailure: (error: string) => void;
}

const qrboxFunction = (viewfinderWidth: number, viewfinderHeight: number) => {
    const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
    const qrboxSize = Math.floor(minEdge * 0.8);
    return {
        width: qrboxSize,
        height: qrboxSize,
    };
};

const QrScanner: React.FC<QrScannerProps> = ({ onScanSuccess, onScanFailure }) => {
  const scannerRegionRef = useRef<HTMLDivElement>(null);
  const scannerInstanceRef = useRef<Html5Qrcode | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const checkPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(track => track.stop());
        setHasPermission(true);
      } catch (err) {
        console.error("Camera permission denied:", err);
        setHasPermission(false);
        toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: "Please enable camera permissions in your browser settings.",
        });
      }
    };
    checkPermission();
  }, [toast]);


  useEffect(() => {
    if (hasPermission && scannerRegionRef.current) {
      const verbose = false;
      const html5Qrcode = new Html5Qrcode(scannerRegionRef.current.id, verbose);
      scannerInstanceRef.current = html5Qrcode;

      html5Qrcode.start(
          { facingMode: "environment" },
          {
              fps: 10,
              qrbox: qrboxFunction,
          },
          onScanSuccess,
          (errorMessage) => {
              // This is the error callback, we can call our onScanFailure prop here
              // We will not log every frame that doesn't find a QR code to avoid console spam
              if (!errorMessage.includes("NotFoundException")) {
                  onScanFailure(errorMessage);
              }
          }
      ).catch(err => {
          onScanFailure(`Unable to start scanning: ${err}`);
      });


      return () => {
        // Cleanup function
        const stopScanner = async () => {
          if (scannerInstanceRef.current && scannerInstanceRef.current.getState() === Html5QrcodeScannerState.SCANNING) {
            try {
              await scannerInstanceRef.current.stop();
            } catch (err) {
              console.error("Failed to stop scanner gracefully:", err);
            }
          }
        };
        stopScanner();
      };
    }
  }, [hasPermission, onScanSuccess, onScanFailure]);

  if (hasPermission === false) {
    return (
      <Alert variant="destructive">
        <CameraOff className="h-4 w-4" />
        <AlertTitle>No Camera Access</AlertTitle>
        <AlertDescription>
          Camera access is required. Please grant permission in your browser settings and refresh the page.
        </AlertDescription>
      </Alert>
    );
  }

  return <div id="qr-scanner-region" ref={scannerRegionRef} className="w-full"></div>;
};

export default QrScanner;
