
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { activities } from '@/lib/data';
import Logo from '@/components/layout/logo';
import { Button } from '@/components/ui/button';
import { Download, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function CertificatePage() {
    const { user } = useUser();
    const params = useParams();
    const activityId = params.activityId as string;
    const router = useRouter();
    const [carbonContribution, setCarbonContribution] = useState('0.00');
    const [isLoading, setIsLoading] = useState(false);
    const certificateRef = useRef<HTMLDivElement>(null);

    const activity = activities.find(a => a.id === activityId);
    
    useEffect(() => {
        // This will only run on the client, after initial hydration
        setCarbonContribution((Math.random() * 20 + 5).toFixed(2));
    }, []);

    const handleDownload = () => {
        if (certificateRef.current) {
            setIsLoading(true);
            html2canvas(certificateRef.current, {
                scale: 2, // Increase resolution for better quality
                useCORS: true,
                backgroundColor: null, 
            }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF({
                    orientation: 'landscape',
                    unit: 'px',
                    format: [canvas.width, canvas.height]
                });
                pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
                pdf.save(`EcoImpact-Certificate-${activity?.name.replace(/ /g, '-')}.pdf`);
                setIsLoading(false);
            }).catch(err => {
                console.error("Error generating PDF:", err);
                setIsLoading(false);
            });
        }
    };

    if (!activity || !user) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p>Loading certificate...</p>
            </div>
        );
    }

    return (
      <>
        <div id="download-controls" className="fixed bottom-4 right-4 z-50 flex gap-2">
            <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Certificates
            </Button>
            <Button onClick={handleDownload} disabled={isLoading}>
                <Download className="mr-2 h-4 w-4" />
                {isLoading ? 'Downloading...' : 'Download as PDF'}
            </Button>
        </div>
        <div ref={certificateRef} id="certificate-container" className="bg-white text-gray-800 font-sans p-8 md:p-12 w-[11in] h-[8.5in] mx-auto my-12 shadow-2xl border-8 border-primary">
            <div className="w-full h-full border-2 border-accent-foreground relative flex flex-col justify-between p-8">
                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-primary"></div>
                <div className="absolute top-0 right-0 w-20 h-20 border-t-4 border-r-4 border-primary"></div>
                <div className="absolute bottom-0 left-0 w-20 h-20 border-b-4 border-l-4 border-primary"></div>
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-primary"></div>

                <header className="text-center">
                    <div className="flex justify-center mb-4 scale-110">
                        <Logo />
                    </div>
                    <h1 className="text-5xl font-bold text-primary" style={{fontFamily: "'Playfair Display', serif"}}>
                        Certificate of Completion
                    </h1>
                    <p className="text-lg mt-2 text-gray-600">This certificate is proudly presented to</p>
                </header>
                
                <main className="text-center my-8">
                    <h2 className="text-6xl font-extrabold text-gray-800 tracking-wider" style={{fontFamily: "'Playfair Display', serif"}}>
                        {user.displayName}
                    </h2>
                </main>

                <section className="text-center">
                    <p className="text-lg text-gray-600">For successfully completing the</p>
                    <p className="text-3xl font-semibold text-primary mt-2">{activity.name}</p>
                    <p className="text-md mt-1 text-gray-500">on {new Date(activity.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}.</p>
                    <p className="text-md mt-4 text-gray-600">Your contribution helped save an estimated <span className="font-bold text-primary">{carbonContribution} kg</span> of CO₂.</p>
                </section>
                
                <footer className="mt-auto pt-8 flex justify-between items-end">
                    <div className="text-center">
                        <p className="font-bold border-b-2 border-gray-400 pb-1 px-4 text-gray-700">{activity.leader.name}</p>
                        <p className="text-sm text-gray-500">Activity Leader, EcoImpact</p>
                    </div>
                    <div className="text-center">
                        <p className="font-bold border-b-2 border-gray-400 pb-1 px-4 text-gray-700">{new Date().toLocaleDateString()}</p>
                        <p className="text-sm text-gray-500">Date Issued</p>
                    </div>
                </footer>
            </div>
        </div>
      </>
    );
}
