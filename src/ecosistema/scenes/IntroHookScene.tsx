import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { TypewriterText } from '../components/TypewriterText';
import { ParticleBackground } from '../components/ParticleBackground';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface IntroHookSceneProps {
	durationInFrames: number;
}

export const IntroHookScene: React.FC<IntroHookSceneProps> = ({ durationInFrames }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Background fade in
	const bgOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: 'clamp',
	});

	// Main text animation with spring
	const textSpring = spring({
		frame: frame - 10,
		fps,
		config: {
			damping: 15,
			stiffness: 100,
			mass: 0.8,
		},
	});

	// Subtitle fade in
	const subtitleOpacity = interpolate(frame, [60, 80], [0, 1], {
		extrapolateRight: 'clamp',
	});

	const subtitleY = interpolate(frame, [60, 80], [30, 0], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				backgroundColor: COLORS.backgroundDark,
				opacity: bgOpacity,
			}}
		>
			{/* Particle background */}
			<ParticleBackground
				particleCount={40}
				colors={[COLORS.orange, COLORS.orangeLight]}
				direction="up"
			/>

			{/* Main content */}
			<AbsoluteFill
				style={{
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'center',
					alignItems: 'center',
					padding: 80,
				}}
			>
				{/* Main hook text */}
				<div
					style={{
						fontFamily: FONTS.heading.family,
						fontSize: FONT_SIZES['3xl'],
						fontWeight: FONTS.heading.weights.bold,
						color: COLORS.white,
						textAlign: 'center',
						transform: `scale(${textSpring})`,
						lineHeight: 1.2,
					}}
				>
					<TypewriterText
						text="Emprender es difícil..."
						startFrame={15}
						charsPerFrame={0.8}
						cursorColor={COLORS.orange}
						showCursor={true}
					/>
				</div>

				{/* Subtitle */}
				<div
					style={{
						fontFamily: FONTS.body.family,
						fontSize: FONT_SIZES.lg,
						fontWeight: FONTS.body.weights.regular,
						color: COLORS.grayMedium,
						textAlign: 'center',
						marginTop: 40,
						opacity: subtitleOpacity,
						transform: `translateY(${subtitleY}px)`,
					}}
				>
					Pero no tienes que hacerlo solo.
				</div>

				{/* Decorative line */}
				<div
					style={{
						width: interpolate(frame, [80, 100], [0, 200], {
							extrapolateRight: 'clamp',
						}),
						height: 4,
						backgroundColor: COLORS.orange,
						marginTop: 40,
						borderRadius: 2,
					}}
				/>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
