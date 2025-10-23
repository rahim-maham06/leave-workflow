import '../styles/globals.css';

export const metadata = {
  title: 'Leave Workflow - SaaS HR Product',
  description: 'An application for managing employee leave requests',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </body>
    </html>
  );
}
