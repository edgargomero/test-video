import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { LightLeak } from '../components/ParticleBackground';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface TransitionToRemotionSceneProps {
	durationInFrames: number;
}

export const TransitionToRemotionScene: React.FC<TransitionToRemotionSceneProps> = ({
	durationInFrames,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Main text animation
	const textSpring = spring({
		frame: frame - 10,
		fps,
		config: {
			damping: 15,
			stiffness: 100,
			mass: 0.8,
		},
	});

	const textOpacity = interpolate(frame, [10, 30], [0, 1], {
		extrapolateRight: 'clamp',
	});

	// Remotion logo/text animation
	const remotionSpring = spring({
		frame: frame - 40,
		fps,
		config: {
			damping: 12,
			stiffness: 150,
			mass: 0.5,
		},
	});

	const remotionOpacity = interpolate(frame, [40, 60], [0, 1], {
		extrapolateRight: 'clamp',
	});

	// Background pulse
	const bgPulse = interpolate(
		Math.sin(frame * 0.08),
		[-1, 1],
		[0.8, 1]
	);

	return (
		<AbsoluteFill
			style={{
				backgroundColor: COLORS.backgroundDark,
			}}
		>
			{/* Animated background */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					background: `radial-gradient(ellipse at 50% 50%, #1a1a2e ${bgPulse * 30}%, ${COLORS.backgroundDark} 100%)`,
				}}
			/>

			{/* Light leaks */}
			<LightLeak intensity={0.2} color={COLORS.orange} position="top-right" />
			<LightLeak intensity={0.15} color="#6366f1" position="bottom-left" />

			<AbsoluteFill
				style={{
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'center',
					alignItems: 'center',
					gap: 30,
				}}
			>
				{/* Intro text */}
				<div
					style={{
						fontFamily: FONTS.body.family,
						fontSize: FONT_SIZES.lg,
						fontWeight: FONTS.body.weights.regular,
						color: COLORS.grayMedium,
						textAlign: 'center',
						opacity: textOpacity,
						transform: `scale(${textSpring})`,
					}}
				>
					Una herramienta que exploramos...
				</div>

				{/* Remotion branding */}
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 20,
						opacity: remotionOpacity,
						transform: `scale(${remotionSpring})`,
					}}
				>
					{/* Remotion-style logo */}
					<div
						style={{
							width: 80,
							height: 80,
							background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
							borderRadius: 16,
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							boxShadow: '0 10px 40px rgba(99, 102, 241, 0.4)',
						}}
					>
						<span
							style={{
								color: COLORS.white,
								fontSize: 40,
								fontWeight: 'bold',
								fontFamily: FONTS.heading.family,
							}}
						>
							R
						</span>
					</div>

					<div
						style={{
							fontFamily: FONTS.heading.family,
							fontSize: FONT_SIZES['2xl'],
							fontWeight: FONTS.heading.weights.bold,
							background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
							WebkitBackgroundClip: 'text',
							WebkitTextFillColor: 'transparent',
							backgroundClip: 'text',
						}}
					>
						Remotion
					</div>
				</div>

				{/* Subtitle */}
				<div
					style={{
						fontFamily: FONTS.body.family,
						fontSize: FONT_SIZES.md,
						fontWeight: FONTS.body.weights.medium,
						color: COLORS.white,
						textAlign: 'center',
						opacity: interpolate(frame, [60, 80], [0, 1], {
							extrapolateRight: 'clamp',
						}),
						maxWidth: 700,
					}}
				>
					Videos programáticos con React
				</div>

				{/* Decorative code brackets */}
				<div
					style={{
						display: 'flex',
						gap: 300,
						marginTop: 20,
						opacity: interpolate(frame, [70, 90], [0, 0.3], {
							extrapolateRight: 'clamp',
						}),
					}}
				>
					<span
						style={{
							fontFamily: 'monospace',
							fontSize: 120,
							color: '#6366f1',
						}}
					>
						{'<'}
					</span>
					<span
						style={{
							fontFamily: 'monospace',
							fontSize: 120,
							color: '#6366f1',
						}}
					>
						{'/>'}
					</span>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
