// app/layout.tsx

import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import "./globals.css";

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
		icon: "/icon.webp",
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
				className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
			>
				{children}
			</body>
		</html>
	);
}
