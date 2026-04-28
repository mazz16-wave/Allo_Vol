import { Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/store/StoreProvider";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Smart Resource Allocation Platform",
  description: "Connecting help where it's needed most.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="antialiased">
      <body className={`${inter.variable} font-sans min-h-screen bg-background text-foreground`}>
        <StoreProvider>
          {children}
          <Toaster position="top-right" toastOptions={{
            style: {
              background: '#fff8f1',
              color: '#421406',
              border: '1px solid #ffd8b4',
            },
          }} />
        </StoreProvider>
      </body>
    </html>
  );
}
