// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Vinay Mhatre | Full Stack Engineer",
	description:
		"Portfolio of Vinay Mhatre. Building scalable backend systems, cloud-native applications, and modern web experiences.",
	openGraph: {
		title: "Vinay Mhatre | Full Stack Engineer",
		description:
			"Building scalable backend systems and modern web applications.",
		type: "website",
	},
	icons: {
		icon: '/icon.webp',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`
          ${geistSans.variable}
          ${geistMono.variable}
          bg-black
          text-gray-200
          font-mono
          antialiased`}
			>
				{children}
			</body>
		</html>
	);
}
