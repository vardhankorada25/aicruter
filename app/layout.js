import "./globals.css";
import Provider from "./provider";
import { Toaster } from "sonner";

export const metadata = {
  title: "AICruiter",
  description: "An AI-powered platform for interview preparation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Provider>
          {children}
          <Toaster />
        </Provider>
      </body>
    </html>
  );
}
