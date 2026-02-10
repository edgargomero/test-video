import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { ParticleBackground, LightLeak } from '../components/ParticleBackground';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface ShowcaseEffectsSceneProps {
	durationInFrames: number;
}

export const ShowcaseEffectsScene: React.FC<ShowcaseEffectsSceneProps> = ({
	durationInFrames,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Title animation
	const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: 'clamp',
	});

	// Effect panels animation
	const panel1Spring = spring({
		frame: frame - 20,
		fps,
		config: { damping: 15, stiffness: 100, mass: 0.8 },
	});

	const panel2Spring = spring({
		frame: frame - 35,
		fps,
		config: { damping: 15, stiffness: 100, mass: 0.8 },
	});

	return (
		<AbsoluteFill style={{ backgroundColor: COLORS.backgroundDark }}>
			{/* Title */}
			<div
				style={{
					position: 'absolute',
					top: 50,
					left: 0,
					right: 0,
					textAlign: 'center',
					opacity: titleOpacity,
					zIndex: 10,
				}}
			>
				<span
					style={{
						fontFamily: FONTS.heading.family,
						fontSize: FONT_SIZES.xl,
						fontWeight: FONTS.heading.weights.bold,
						color: COLORS.white,
					}}
				>
					Efectos{' '}
					<span style={{ color: COLORS.orange }}>Visuales</span>
				</span>
			</div>

			{/* Effect panels */}
			<AbsoluteFill
				style={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					gap: 60,
					paddingTop: 80,
				}}
			>
				{/* Light Leaks Panel */}
				<div
					style={{
						width: 500,
						height: 400,
						backgroundColor: COLORS.black,
						borderRadius: 20,
						overflow: 'hidden',
						position: 'relative',
						transform: `scale(${panel1Spring})`,
						boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
					}}
				>
					{/* Demo content */}
					<div
						style={{
							position: 'absolute',
							top: 0,
							left: 0,
							right: 0,
							bottom: 0,
							background: `linear-gradient(135deg, #1a1a2e 0%, #0f0f1a 100%)`,
						}}
					/>

					{/* Light leak effects */}
					<LightLeak intensity={0.4} color={COLORS.orange} position="top-right" />
					<LightLeak intensity={0.3} color="#6366F1" position="bottom-left" />

					{/* Label */}
					<div
						style={{
							position: 'absolute',
							bottom: 20,
							left: 0,
							right: 0,
							textAlign: 'center',
						}}
					>
						<span
							style={{
								fontFamily: FONTS.heading.family,
								fontSize: FONT_SIZES.md,
								fontWeight: FONTS.heading.weights.semibold,
								color: COLORS.white,
								backgroundColor: 'rgba(0,0,0,0.6)',
								padding: '8px 20px',
								borderRadius: 10,
							}}
						>
							Light Leaks
						</span>
					</div>

					{/* Center content */}
					<div
						style={{
							position: 'absolute',
							top: '50%',
							left: '50%',
							transform: 'translate(-50%, -50%)',
							textAlign: 'center',
						}}
					>
						<span
							style={{
								fontFamily: FONTS.heading.family,
								fontSize: FONT_SIZES.lg,
								fontWeight: FONTS.heading.weights.bold,
								color: COLORS.white,
								textShadow: '0 0 30px rgba(255,102,0,0.5)',
							}}
						>
							Cinematic Feel
						</span>
					</div>
				</div>

				{/* Particles Panel */}
				<div
					style={{
						width: 500,
						height: 400,
						backgroundColor: COLORS.black,
						borderRadius: 20,
						overflow: 'hidden',
						position: 'relative',
						transform: `scale(${panel2Spring})`,
						boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
					}}
				>
					{/* Particle background */}
					<ParticleBackground
						particleCount={30}
						colors={[COLORS.orange, COLORS.orangeLight, '#6366F1']}
						direction="random"
						width={500}
						height={400}
					/>

					{/* Label */}
					<div
						style={{
							position: 'absolute',
							bottom: 20,
							left: 0,
							right: 0,
							textAlign: 'center',
							zIndex: 10,
						}}
					>
						<span
							style={{
								fontFamily: FONTS.heading.family,
								fontSize: FONT_SIZES.md,
								fontWeight: FONTS.heading.weights.semibold,
								color: COLORS.white,
								backgroundColor: 'rgba(0,0,0,0.6)',
								padding: '8px 20px',
								borderRadius: 10,
							}}
						>
							Particles
						</span>
					</div>

					{/* Center content */}
					<div
						style={{
							position: 'absolute',
							top: '50%',
							left: '50%',
							transform: 'translate(-50%, -50%)',
							textAlign: 'center',
							zIndex: 10,
						}}
					>
						<span
							style={{
								fontFamily: FONTS.heading.family,
								fontSize: FONT_SIZES.lg,
								fontWeight: FONTS.heading.weights.bold,
								color: COLORS.white,
								textShadow: '0 2px 10px rgba(0,0,0,0.8)',
							}}
						>
							Dynamic Motion
						</span>
					</div>
				</div>
			</AbsoluteFill>

			{/* Code example at bottom */}
			<div
				style={{
					position: 'absolute',
					bottom: 50,
					left: 0,
					right: 0,
					display: 'flex',
					justifyContent: 'center',
					opacity: interpolate(frame, [60, 80], [0, 1], {
						extrapolateRight: 'clamp',
					}),
				}}
			>
				<div
					style={{
						padding: '15px 30px',
						backgroundColor: COLORS.black,
						borderRadius: 12,
						fontFamily: 'monospace',
						fontSize: 16,
						color: COLORS.grayMedium,
						border: `1px solid ${COLORS.grayDark}`,
					}}
				>
					{'mixBlendMode: "screen" + filter: "blur(60px)"'}
				</div>
			</div>
		</AbsoluteFill>
	);
};
