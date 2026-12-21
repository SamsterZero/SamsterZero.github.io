import { ArrowUp } from "lucide-react";

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="site-container footer-inner">
				<p>© {new Date().getFullYear()} Vinay Mhatre</p>
				<p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
				<a href="#top">
					Back to top <ArrowUp size={16} aria-hidden="true" />
				</a>
			</div>
		</footer>
	);
}
