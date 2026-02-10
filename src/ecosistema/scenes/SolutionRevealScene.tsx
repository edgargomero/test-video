import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface SolutionRevealSceneProps {
	durationInFrames: number;
}

export const SolutionRevealScene: React.FC<SolutionRevealSceneProps> = ({ durationInFrames }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Wipe transition effect
	const wipeProgress = interpolate(frame, [0, 30], [0, 100], {
		extrapolateRight: 'clamp',
	});

	// Logo animation
	const logoSpring = spring({
		frame: frame - 30,
		fps,
		config: {
			damping: 12,
			stiffness: 100,
			mass: 0.8,
		},
	});

	const logoScale = interpolate(logoSpring, [0, 1], [0.5, 1]);
	const logoOpacity = interpolate(frame, [30, 50], [0, 1], {
		extrapolateRight: 'clamp',
	});

	// Text animations
	const textOpacity = interpolate(frame, [50, 70], [0, 1], {
		extrapolateRight: 'clamp',
	});

	const textY = interpolate(frame, [50, 70], [30, 0], {
		extrapolateRight: 'clamp',
	});

	// Glow effect
	const glowIntensity = interpolate(
		Math.sin(frame * 0.1),
		[-1, 1],
		[0.3, 0.8]
	);

	return (
		<AbsoluteFill style={{ backgroundColor: COLORS.backgroundDark }}>
			{/* Wipe reveal background */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					width: `${wipeProgress}%`,
					height: '100%',
					background: `linear-gradient(135deg, ${COLORS.black} 0%, ${COLORS.backgroundDark} 100%)`,
				}}
			/>

			{/* Glow effect behind logo */}
			<div
				style={{
					position: 'absolute',
					top: '50%',
					left: '50%',
					transform: 'translate(-50%, -50%)',
					width: 400,
					height: 400,
					background: `radial-gradient(circle, ${COLORS.orange}${Math.floor(glowIntensity * 60).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
					filter: 'blur(60px)',
					opacity: logoOpacity,
				}}
			/>

			{/* Main content */}
			<AbsoluteFill
				style={{
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'center',
					alignItems: 'center',
					gap: 40,
				}}
			>
				{/* "La solución" text */}
				<div
					style={{
						fontFamily: FONTS.body.family,
						fontSize: FONT_SIZES.md,
						fontWeight: FONTS.body.weights.medium,
						color: COLORS.orange,
						textTransform: 'uppercase',
						letterSpacing: 8,
						opacity: textOpacity,
						transform: `translateY(${-textY}px)`,
					}}
				>
					La Solución
				</div>

				{/* Logo placeholder - using text as fallback */}
				<div
					style={{
						opacity: logoOpacity,
						transform: `scale(${logoScale})`,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: 20,
					}}
				>
					{/* Logo circle */}
					<div
						style={{
							width: 150,
							height: 150,
							borderRadius: '50%',
							backgroundColor: COLORS.orange,
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							boxShadow: `0 0 60px ${COLORS.orange}80`,
						}}
					>
						<span
							style={{
								fontSize: 80,
								fontWeight: 'bold',
								color: COLORS.white,
								fontFamily: FONTS.heading.family,
							}}
						>
							ES
						</span>
					</div>

					{/* Brand name */}
					<div
						style={{
							fontFamily: FONTS.heading.family,
							fontSize: FONT_SIZES['2xl'],
							fontWeight: FONTS.heading.weights.bold,
							color: COLORS.white,
							textAlign: 'center',
						}}
					>
						Ecosistema{' '}
						<span style={{ color: COLORS.orange }}>Startup</span>
					</div>
				</div>

				{/* Tagline */}
				<div
					style={{
						fontFamily: FONTS.body.family,
						fontSize: FONT_SIZES.lg,
						fontWeight: FONTS.body.weights.regular,
						color: COLORS.grayMedium,
						textAlign: 'center',
						opacity: textOpacity,
						transform: `translateY(${textY}px)`,
						maxWidth: 800,
					}}
				>
					La comunidad que impulsa tu emprendimiento
				</div>
			</AbsoluteFill>

			{/* Decorative corners */}
			{[
				{ top: 40, left: 40 },
				{ top: 40, right: 40 },
				{ bottom: 40, left: 40 },
				{ bottom: 40, right: 40 },
			].map((pos, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						width: 60,
						height: 60,
						borderColor: COLORS.orange,
						borderWidth: 3,
						borderStyle: 'solid',
						borderTop: pos.top ? '3px solid' : 'none',
						borderBottom: pos.bottom ? '3px solid' : 'none',
						borderLeft: pos.left ? '3px solid' : 'none',
						borderRight: pos.right ? '3px solid' : 'none',
						opacity: interpolate(frame, [60, 80], [0, 0.5], {
							extrapolateRight: 'clamp',
						}),
						...pos,
					}}
				/>
			))}
		</AbsoluteFill>
	);
};
