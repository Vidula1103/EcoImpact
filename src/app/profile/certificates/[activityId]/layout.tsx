
// This is a special layout that removes the default header, footer, and side navigation
// to allow for a clean, printable certificate page.
export default function CertificateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-100">
        {children}
    </div>
  );
}
