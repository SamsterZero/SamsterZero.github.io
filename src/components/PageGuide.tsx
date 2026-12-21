"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type CatPose = "peek-top" | "peek-tail" | "paws" | "side" | "full";
type WalkView = "side" | "top";

interface SpotVariant {
	selector: string;
	pose: CatPose;
	align: "right" | "left" | "center";
	offsetX: number;
	offsetY: number;
}

interface SectionSpots {
	scrollId: string;
	label: string;
	variants: SpotVariant[];
}

const SECTIONS: SectionSpots[] = [
	{
		scrollId: "hero",
		label: "Hero",
		variants: [
			{
				selector: '[aria-label="Organizations and core stack"]',
				pose: "peek-top",
				align: "right",
				offsetX: -88,
				offsetY: -34,
			},
			{
				selector: '[aria-label="Organizations and core stack"]',
				pose: "paws",
				align: "left",
				offsetX: 18,
				offsetY: -34,
			},
			{
				selector: '[aria-label="Organizations and core stack"]',
				pose: "peek-tail",
				align: "center",
				offsetX: 0,
				offsetY: -34,
			},
		],
	},
	{
		scrollId: "projects",
		label: "Projects",
		variants: [
			{
				selector: "#projects a",
				pose: "peek-tail",
				align: "right",
				offsetX: -98,
				offsetY: -38,
			},
			{
				selector: "#projects a",
				pose: "peek-top",
				align: "left",
				offsetX: 24,
				offsetY: -38,
			},
			{
				selector: "#projects a",
				pose: "paws",
				align: "center",
				offsetX: 0,
				offsetY: -38,
			},
		],
	},
	{
		scrollId: "skills",
		label: "Skills",
		variants: [
			{
				selector: "#skills h2",
				pose: "paws",
				align: "right",
				offsetX: -100,
				offsetY: -18,
			},
			{
				selector: "#skills > div:last-child",
				pose: "peek-top",
				align: "left",
				offsetX: 28,
				offsetY: -44,
			},
			{
				selector: "#skills > div:last-child",
				pose: "peek-tail",
				align: "right",
				offsetX: -96,
				offsetY: -44,
			},
		],
	},
	{
		scrollId: "services",
		label: "Services",
		variants: [
			{
				selector: '#services [role="region"]',
				pose: "side",
				align: "right",
				offsetX: -96,
				offsetY: -46,
			},
			{
				selector: '#services [role="region"]',
				pose: "paws",
				align: "left",
				offsetX: 24,
				offsetY: -46,
			},
			{
				selector: '#services [role="region"]',
				pose: "peek-top",
				align: "center",
				offsetX: 0,
				offsetY: -46,
			},
		],
	},
	{
		scrollId: "contact",
		label: "Contact",
		variants: [
			{
				selector: "#contact > div",
				pose: "full",
				align: "center",
				offsetX: 0,
				offsetY: -50,
			},
			{
				selector: "#contact > div",
				pose: "peek-top",
				align: "left",
				offsetX: 28,
				offsetY: -46,
			},
			{
				selector: "#contact > div",
				pose: "peek-tail",
				align: "right",
				offsetX: -108,
				offsetY: -46,
			},
		],
	},
];

// Snow-white fur & monochrome feature palette
const PALETTE: Record<string, string> = {
	" ": "",
	k: "#27272a", // soft charcoal outline so white fur pops on black bg
	d: "#d4d4d8", // cool silver-white fur shadow
	m: "#e4e4e7", // soft snow-white midtone
	g: "#f4f4f5", // bright snow-white fur
	l: "#ffffff", // pure snow-white highlight / paw tips
	p: "#a1a1aa", // inner ear / nose accent
	e: "#09090b", // dark eye pupil
};

// Front-facing head for peeking/seated poses (24x15)
const HEAD_PIXELS = [
	"   kk            kk     ",
	"  kllk          kllk    ",
	"  klpk          kplk    ",
	"  klglk  kkkk  klglk    ",
	"  klgllkkllllkkllglk    ",
	"  kllllllllllllllllk    ",
	"  kllgllllllllllgllk    ",
	" kllggllllllllllggllk   ",
	" kllllllllllllllllllk   ",
	" klllllddllllddlllllk   ",
	" kllllddddlllldddlllk   ",
	"  kllllddkllkddllllk    ",
	"   klllllllllllllgk     ",
	"    klllldppdllllk      ",
	"     kkkkkkkkkkkk       ",
];

const PAWS_PIXELS = [
	"   kkk          kkk     ",
	"  kllgk        kgllk    ",
	"  kggdk        kdggk    ",
	"   kkk          kkk     ",
];

// Seated snow-white cat body with sloped shoulders, chest fluff, haunches & paws (24x11)
const BODY_PIXELS = [
	"      kllllllllllk      ",
	"     klllwwwwwwlllk     ",
	"    klllwwwwwwwwlllk    ",
	"    kllggwwwwwwggllk    ",
	"   kddllggggggggllddk   ",
	"   kddllggggggggllddk   ",
	"   kddmllggggggllmddk   ",
	"   kddmmllggggllmmddk   ",
	"    kddmmllllllmmddk    ",
	"    kllgkddkkddkgllk    ",
	"     kkk  kkkk  kkk     ",
];

const TAIL_PIXELS = [
	"      kkk ",
	"     kllgk",
	"     klllk",
	"      kllk",
	"      kllk",
	"     kllgk",
	"    kllgk ",
	"   kllgk  ",
	"  kllgk   ",
	" kllgk    ",
	"kllgk     ",
	"kkkk      ",
];

// Realistic side-view walking cat (facing right, 30x12)
const SIDE_BODY_PIXELS = [
	"                    kk  kk    ",
	"                   klpkklgk   ",
	"  kkk             kllllllllk  ",
	" kllgk            klllllellk  ",
	" kllk            klllllllllp  ",
	"  kllk     kkkkkkkllggllkkk   ",
	"   kllk  kklllllllllllggdk    ",
	"    kllkklllllllllllllllk     ",
	"     kllllggggggggggggllk     ",
	"     klllggddddddddddgglk     ",
	"      kllgddkkkkkkkkddglk     ",
	"      kllgk          kgllk    ",
];

// 4-frame side-view leg strides with realistic knee/hock angles (30x4, placed at y=15)
const SIDE_WALK_LEGS: string[][] = [
	[
		"      kllk             kllk   ",
		"     kllk   kddk  kddk  kllk  ",
		"    kllk    kddk  kddk   kllk ",
		"    kkk     kkk    kkk    kkk ",
	],
	[
		"       kllk           kllk    ",
		"       kllk  kddk    kllk     ",
		"       kkk   kddk    kkk      ",
		"             kkk              ",
	],
	[
		"       kddk         kddk      ",
		"      kddk  kllk   kddk kllk  ",
		"      kkk   kllk   kkk   kllk ",
		"            kkk          kkk  ",
	],
	[
		"       kddk          kddk     ",
		"       kddk kllk    kddk      ",
		"       kkk  kllk    kkk       ",
		"            kkk               ",
	],
];

// Realistic top-down walking cat with shoulders, waist & hips (16x20)
const TOP_BODY_PIXELS = [
	"       kkk      ",
	"      kllgk     ",
	"     kllgk      ",
	"      kllk      ",
	"     kllllk     ",
	"    kllggllk    ",
	"    kllgggllk   ",
	"    kllggllk    ",
	"     kllllk     ",
	"    kllggllk    ",
	"   klllgglllk   ",
	"    kllllllk    ",
	"     kllllk     ",
	"   kllllllllk   ",
	"  kllpkllkpllk  ",
	"  kllkllllkllk  ",
	"  kllllllllllk  ",
	"   kllllllllk   ",
	"    kllggllk    ",
	"     kkkkkk     ",
];

// 4-frame top-down paw strides (16x18, placed at y=4)
const TOP_WALK_PAWS: string[][] = [
	[
		"  kk            ",
		" kllk           ",
		"  kk        kk  ",
		"           kllk ",
		"            kk  ",
		"                ",
		"                ",
		"                ",
		"                ",
		"           kk   ",
		"          kllk  ",
		"  kk       kk   ",
		" kllk           ",
		"  kk            ",
	],
	[
		"                ",
		"  kk            ",
		" kllk       kk  ",
		"  kk       kllk ",
		"            kk  ",
		"                ",
		"                ",
		"                ",
		"                ",
		"                ",
		"  kk       kk   ",
		" kllk     kllk  ",
		"  kk       kk   ",
		"                ",
	],
	[
		"            kk  ",
		"           kllk ",
		"  kk        kk  ",
		" kllk           ",
		"  kk            ",
		"                ",
		"                ",
		"                ",
		"                ",
		"  kk            ",
		" kllk           ",
		"  kk       kk   ",
		"          kllk  ",
		"           kk   ",
	],
	[
		"                ",
		"            kk  ",
		"  kk       kllk ",
		" kllk       kk  ",
		"  kk            ",
		"                ",
		"                ",
		"                ",
		"                ",
		"                ",
		"  kk       kk   ",
		" kllk     kllk  ",
		"  kk       kk   ",
		"                ",
	],
];

interface PixelRect {
	key: string;
	x: number;
	y: number;
	fill: string;
}

function parsePixels(rows: string[], offsetX = 0, offsetY = 0): PixelRect[] {
	const rects: PixelRect[] = [];
	for (let y = 0; y < rows.length; y++) {
		const row = rows[y];
		for (let x = 0; x < row.length; x++) {
			const ch = row[x];
			const fill = PALETTE[ch];
			if (fill) {
				rects.push({
					key: `${offsetX + x}-${offsetY + y}`,
					x: offsetX + x,
					y: offsetY + y,
					fill,
				});
			}
		}
	}
	return rects;
}

function PixelCat({
	pose,
	caughtAll,
	isMoving,
	walkView,
	facingLeft,
	walkingUp,
	reducedMotion,
}: {
	pose: CatPose;
	caughtAll: boolean;
	isMoving: boolean;
	walkView: WalkView;
	facingLeft: boolean;
	walkingUp: boolean;
	reducedMotion: boolean;
}) {
	const [blinkStage, setBlinkStage] = useState<0 | 1 | 2>(0);
	const [earTwitch, setEarTwitch] = useState(false);
	const [walkFrame, setWalkFrame] = useState(0);

	useEffect(() => {
		if (reducedMotion || !isMoving) {
			setWalkFrame(0);
			return;
		}

		const id = window.setInterval(() => {
			setWalkFrame((prev) => (prev + 1) % 4);
		}, 120);

		return () => window.clearInterval(id);
	}, [isMoving, reducedMotion]);

	useEffect(() => {
		if (reducedMotion || caughtAll) return;

		let t1: number | undefined;
		let t2: number | undefined;
		let t3: number | undefined;
		let earTimeout: number | undefined;

		const blinkInterval = window.setInterval(() => {
			setBlinkStage(1);
			t1 = window.setTimeout(() => setBlinkStage(2), 55);
			t2 = window.setTimeout(() => setBlinkStage(1), 150);
			t3 = window.setTimeout(() => setBlinkStage(0), 210);
		}, 3200);

		const earInterval = window.setInterval(() => {
			setEarTwitch(true);
			earTimeout = window.setTimeout(() => setEarTwitch(false), 260);
		}, 4700);

		return () => {
			window.clearInterval(blinkInterval);
			window.clearInterval(earInterval);
			if (t1 !== undefined) window.clearTimeout(t1);
			if (t2 !== undefined) window.clearTimeout(t2);
			if (t3 !== undefined) window.clearTimeout(t3);
			if (earTimeout !== undefined) window.clearTimeout(earTimeout);
		};
	}, [reducedMotion, caughtAll]);

	const headRects = useMemo(() => parsePixels(HEAD_PIXELS, 0, 0), []);
	const pawRects = useMemo(() => parsePixels(PAWS_PIXELS, 0, 14), []);
	const bodyRects = useMemo(() => parsePixels(BODY_PIXELS, 0, 13), []);
	const tailRects = useMemo(() => parsePixels(TAIL_PIXELS, 18, 11), []);

	const sideBodyRects = useMemo(() => parsePixels(SIDE_BODY_PIXELS, 0, 3), []);
	const sideLegSets = useMemo(
		() => SIDE_WALK_LEGS.map((frame) => parsePixels(frame, 0, 15)),
		[],
	);

	const topBodyRects = useMemo(() => parsePixels(TOP_BODY_PIXELS, 6, 1), []);
	const topPawSets = useMemo(
		() => TOP_WALK_PAWS.map((frame) => parsePixels(frame, 6, 3)),
		[],
	);

	const strideBob = isMoving && !reducedMotion && walkFrame % 2 === 1 ? -1 : 0;

	// Walking: Side-view or Top-down view
	if (isMoving) {
		if (walkView === "top") {
			return (
				<div style={{ transform: walkingUp ? "rotate(180deg)" : undefined }}>
					<svg
						width="84"
						height="66"
						viewBox="0 0 28 24"
						shapeRendering="crispEdges"
						aria-hidden="true"
						className="block drop-shadow-[0_4px_14px_rgba(0,0,0,0.95)]"
					>
						{topPawSets[walkFrame].map((r) => (
							<rect
								key={r.key}
								x={r.x}
								y={r.y}
								width={1}
								height={1}
								fill={r.fill}
							/>
						))}
						{topBodyRects.map((r) => {
							// Subtle tail sway at top of overhead view (y <= 4)
							const tailSway =
								r.y <= 4 ? (walkFrame % 2 === 0 ? -0.5 : 0.5) : 0;
							return (
								<rect
									key={r.key}
									x={r.x + tailSway}
									y={r.y}
									width={1}
									height={1}
									fill={r.fill}
								/>
							);
						})}
					</svg>
				</div>
			);
		}

		// Side-view walking
		return (
			<div style={{ transform: facingLeft ? "scaleX(-1)" : undefined }}>
				<svg
					width="90"
					height="64"
					viewBox="0 0 30 21"
					shapeRendering="crispEdges"
					aria-hidden="true"
					className="block drop-shadow-[0_4px_14px_rgba(0,0,0,0.95)]"
				>
					{sideBodyRects.map((r) => (
						<rect
							key={r.key}
							x={r.x}
							y={r.y + strideBob}
							width={1}
							height={1}
							fill={r.fill}
						/>
					))}
					{sideLegSets[walkFrame].map((r) => (
						<rect
							key={r.key}
							x={r.x}
							y={r.y}
							width={1}
							height={1}
							fill={r.fill}
						/>
					))}
				</svg>
			</div>
		);
	}

	// Idle / peeking poses
	const happy = caughtAll || pose === "full";
	const showSeatedBody = pose === "full" || pose === "side";
	const showPaws = pose === "peek-top" || pose === "paws";
	const showTail = pose === "peek-tail" || pose === "side" || pose === "full";

	return (
		<motion.div
			animate={
				reducedMotion
					? undefined
					: {
							y: [0, -1.5, 0],
						}
			}
			transition={
				reducedMotion
					? undefined
					: {
							duration: 2.8,
							repeat: Number.POSITIVE_INFINITY,
							ease: "easeInOut",
						}
			}
		>
			<svg
				width="86"
				height="64"
				viewBox="0 0 28 26"
				shapeRendering="crispEdges"
				aria-hidden="true"
				className="block drop-shadow-[0_4px_14px_rgba(0,0,0,0.95)]"
			>
				{showTail && (
					<motion.g
						style={{ transformOrigin: "19px 21px" }}
						animate={
							reducedMotion
								? undefined
								: {
										rotate: [-6, 10, -4, 6, -6],
									}
						}
						transition={
							reducedMotion
								? undefined
								: {
										duration: 2.6,
										repeat: Number.POSITIVE_INFINITY,
										ease: "easeInOut",
									}
						}
					>
						{tailRects.map((r) => (
							<rect
								key={r.key}
								x={r.x}
								y={r.y}
								width={1}
								height={1}
								fill={r.fill}
							/>
						))}
					</motion.g>
				)}

				{showSeatedBody && (
					<motion.g
						style={{ transformOrigin: "12px 23px" }}
						animate={
							reducedMotion
								? undefined
								: {
										scaleY: [1, 1.035, 1],
									}
						}
						transition={
							reducedMotion
								? undefined
								: {
										duration: 2.6,
										repeat: Number.POSITIVE_INFINITY,
										ease: "easeInOut",
									}
						}
					>
						{bodyRects.map((r) => (
							<rect
								key={r.key}
								x={r.x}
								y={r.y}
								width={1}
								height={1}
								fill={r.fill}
							/>
						))}
					</motion.g>
				)}

				<g>
					{headRects.map((r) => {
						const isLeftEar = r.y <= 3 && r.x <= 6;
						return (
							<rect
								key={r.key}
								x={r.x}
								y={isLeftEar && earTwitch ? r.y + 0.5 : r.y}
								width={1}
								height={1}
								fill={r.fill}
							/>
						);
					})}

					{happy ? (
						<>
							<rect x="6" y="7" width="1" height="1" fill="#09090b" />
							<rect x="7" y="6" width="1" height="1" fill="#09090b" />
							<rect x="8" y="7" width="1" height="1" fill="#09090b" />
							<rect x="14" y="7" width="1" height="1" fill="#09090b" />
							<rect x="15" y="6" width="1" height="1" fill="#09090b" />
							<rect x="16" y="7" width="1" height="1" fill="#09090b" />
						</>
					) : blinkStage === 2 ? (
						<>
							<rect x="6" y="8" width="3" height="1" fill="#27272a" />
							<rect x="14" y="8" width="3" height="1" fill="#27272a" />
						</>
					) : blinkStage === 1 ? (
						<>
							<rect x="6" y="7" width="3" height="1" fill="#d4d4d8" />
							<rect x="6" y="8" width="3" height="1" fill="#09090b" />
							<rect x="14" y="7" width="3" height="1" fill="#d4d4d8" />
							<rect x="14" y="8" width="3" height="1" fill="#09090b" />
						</>
					) : (
						<>
							<rect x="6" y="6" width="3" height="3" fill="#09090b" />
							<rect x="6" y="6" width="1" height="1" fill="#ffffff" />

							<rect x="14" y="6" width="3" height="3" fill="#09090b" />
							<rect x="14" y="6" width="1" height="1" fill="#ffffff" />
						</>
					)}

					<rect x="2" y="9" width="2" height="1" fill="#a1a1aa" />
					<rect x="2" y="11" width="2" height="1" fill="#71717a" />
					<rect x="19" y="9" width="2" height="1" fill="#a1a1aa" />
					<rect x="19" y="11" width="2" height="1" fill="#71717a" />
				</g>

				{showPaws &&
					pawRects.map((r) => (
						<rect
							key={r.key}
							x={r.x}
							y={r.y}
							width={1}
							height={1}
							fill={r.fill}
						/>
					))}
			</svg>
		</motion.div>
	);
}

interface PathKeyframes {
	top: number[];
	left: number[];
}

export default function PageGuide() {
	const shouldReduceMotion = useReducedMotion();
	const [sectionIndex, setSectionIndex] = useState(0);
	const [variantIndex, setVariantIndex] = useState(0);
	const [caughtAll, setCaughtAll] = useState(false);
	const [isMoving, setIsMoving] = useState(false);
	const [walkView, setWalkView] = useState<WalkView>("side");
	const [facingLeft, setFacingLeft] = useState(false);
	const [walkingUp, setWalkingUp] = useState(false);
	const [path, setPath] = useState<PathKeyframes | null>(null);
	const manualPathRef = useRef(false);
	const pendingScrollIndexRef = useRef<number | null>(null);
	const phaseTimersRef = useRef<number[]>([]);

	const clearPhaseTimers = useCallback(() => {
		for (const id of phaseTimersRef.current) {
			window.clearTimeout(id);
		}
		phaseTimersRef.current = [];
	}, []);

	useEffect(() => () => clearPhaseTimers(), [clearPhaseTimers]);

	const getSpotCoords = useCallback(
		(secIdx: number, varIdx: number, jitterX = 0) => {
			const section = SECTIONS[secIdx];
			const variant = section.variants[varIdx] ?? section.variants[0];
			const target =
				document.querySelector(variant.selector) ??
				document.getElementById(section.scrollId);
			const main = document.querySelector("main");
			if (!target || !main) return null;

			const rect = target.getBoundingClientRect();
			const mainRect = main.getBoundingClientRect();

			let left = rect.left - mainRect.left + variant.offsetX + jitterX;
			if (variant.align === "right") {
				left = rect.right - mainRect.left + variant.offsetX + jitterX;
			} else if (variant.align === "center") {
				left =
					rect.left -
					mainRect.left +
					rect.width / 2 -
					42 +
					variant.offsetX +
					jitterX;
			}

			const top = Math.max(48, rect.top - mainRect.top + variant.offsetY);
			const clampedLeft = Math.max(12, Math.min(mainRect.width - 96, left));
			return { top, left: clampedLeft, mainWidth: mainRect.width };
		},
		[],
	);

	useEffect(() => {
		const updateStatic = () => {
			const next = getSpotCoords(sectionIndex, variantIndex);
			if (!next) return;
			setPath({ top: [next.top], left: [next.left] });
		};

		if (manualPathRef.current) {
			manualPathRef.current = false;
			window.addEventListener("resize", updateStatic);
			return () => window.removeEventListener("resize", updateStatic);
		}

		const raf = window.requestAnimationFrame(updateStatic);
		const timer = window.setTimeout(updateStatic, 350);
		window.addEventListener("resize", updateStatic);

		return () => {
			window.cancelAnimationFrame(raf);
			window.clearTimeout(timer);
			window.removeEventListener("resize", updateStatic);
		};
	}, [sectionIndex, variantIndex, getSpotCoords]);

	const scrollToSpot = useCallback(
		(index: number) => {
			const target = document.getElementById(SECTIONS[index].scrollId);
			if (!target) return;
			target.scrollIntoView({
				behavior: shouldReduceMotion ? "auto" : "smooth",
				block: "start",
			});
		},
		[shouldReduceMotion],
	);

	const moveToSection = (nextSectionIdx: number) => {
		const nextVariants = SECTIONS[nextSectionIdx].variants;
		const nextVarIdx = Math.floor(Math.random() * nextVariants.length);
		const jitterX = Math.floor((Math.random() - 0.5) * 40);

		const from = getSpotCoords(sectionIndex, variantIndex);
		const to = getSpotCoords(nextSectionIdx, nextVarIdx, jitterX);
		clearPhaseTimers();

		if (!from || !to || shouldReduceMotion) {
			setSectionIndex(nextSectionIdx);
			setVariantIndex(nextVarIdx);
			if (to) setPath({ top: [to.top], left: [to.left] });
			scrollToSpot(nextSectionIdx);
			return;
		}

		const gutterLeft =
			to.left > to.mainWidth * 0.5 ? Math.max(16, to.mainWidth - 96) : 16;

		setFacingLeft(gutterLeft < from.left);
		setWalkingUp(to.top < from.top);
		setWalkView("side");

		// Switch views along the 1.85s path:
		// 0.00-0.25 (0-460ms): side view stepping to gutter
		// 0.25-0.78 (460-1440ms): top-down view walking along gutter
		// 0.78-1.00 (1440-1850ms): side view stepping onto target
		const tTop = window.setTimeout(() => setWalkView("top"), 460);
		const tSide = window.setTimeout(() => {
			setFacingLeft(to.left < gutterLeft);
			setWalkView("side");
		}, 1440);
		phaseTimersRef.current = [tTop, tSide];

		manualPathRef.current = true;
		pendingScrollIndexRef.current = nextSectionIdx;
		setSectionIndex(nextSectionIdx);
		setVariantIndex(nextVarIdx);
		setIsMoving(true);
		setPath({
			top: [from.top, from.top - 16, to.top - 20, to.top],
			left: [from.left, gutterLeft, gutterLeft, to.left],
		});
	};

	const handleWalkComplete = () => {
		clearPhaseTimers();
		setIsMoving(false);
		setFacingLeft(false);
		setWalkingUp(false);
		setWalkView("side");
		if (pendingScrollIndexRef.current !== null) {
			const idx = pendingScrollIndexRef.current;
			pendingScrollIndexRef.current = null;
			scrollToSpot(idx);
		}
	};

	const handleCatch = () => {
		if (caughtAll || isMoving) return;

		if (sectionIndex < SECTIONS.length - 1) {
			moveToSection(sectionIndex + 1);
		} else {
			setCaughtAll(true);
		}
	};

	const handleReset = () => {
		setCaughtAll(false);
		moveToSection(0);
	};

	const currentSection = SECTIONS[sectionIndex];
	const currentVariant =
		currentSection.variants[variantIndex] ?? currentSection.variants[0];
	const score = caughtAll ? SECTIONS.length : sectionIndex;

	return (
		<>
			{/* Minimal top note */}
			<div className="fixed top-3 left-1/2 z-40 -translate-x-1/2 font-mono">
				<div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-black/85 px-3.5 py-1 text-[11px] text-zinc-400 backdrop-blur-md">
					{caughtAll ? (
						<>
							<span className="text-zinc-200">
								cat caught · {score}/{SECTIONS.length}
							</span>
							<button
								type="button"
								onClick={handleReset}
								aria-label="Play catch the cat again"
								className="inline-flex cursor-pointer items-center gap-1 text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
							>
								<RotateCcw className="h-3 w-3" />
							</button>
						</>
					) : (
						<button
							type="button"
							onClick={() => scrollToSpot(sectionIndex)}
							className="cursor-pointer transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
						>
							catch the cat ·{" "}
							<span className="tabular-nums text-zinc-200">
								{score}/{SECTIONS.length}
							</span>
						</button>
					)}
				</div>
			</div>

			{/* Snow-white pixel cat walking around UI elements */}
			{path && (
				<motion.button
					type="button"
					onClick={handleCatch}
					initial={false}
					animate={{ top: path.top, left: path.left }}
					transition={
						shouldReduceMotion || path.top.length === 1
							? { duration: 0 }
							: {
									duration: 1.85,
									times: [0, 0.25, 0.78, 1],
									ease: "easeInOut",
								}
					}
					onAnimationComplete={handleWalkComplete}
					whileHover={shouldReduceMotion ? undefined : { scale: 1.07, y: -2 }}
					whileTap={shouldReduceMotion ? undefined : { scale: 0.92, y: 2 }}
					aria-label={
						caughtAll
							? "Cat caught at Contact"
							: `Catch the snow-white cat hiding near ${currentSection.label}`
					}
					className="absolute z-30 cursor-pointer select-none rounded-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
				>
					<PixelCat
						pose={currentVariant.pose}
						caughtAll={caughtAll}
						isMoving={isMoving}
						walkView={walkView}
						facingLeft={facingLeft}
						walkingUp={walkingUp}
						reducedMotion={Boolean(shouldReduceMotion)}
					/>
				</motion.button>
			)}
		</>
	);
}
