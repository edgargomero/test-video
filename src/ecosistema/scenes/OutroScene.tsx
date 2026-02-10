import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { ParticleBackground, LightLeak } from '../components/ParticleBackground';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface OutroSceneProps {
	durationInFrames: number;
}

export const OutroScene: React.FC<OutroSceneProps> = ({ durationInFrames }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Logo animation
	const logoSpring = spring({
		frame: frame - 10,
		fps,
		config: {
			damping: 12,
			stiffness: 100,
			mass: 0.8,
		},
	});

	// CTA button pulsating effect
	const buttonPulse = interpolate(
		Math.sin(frame * 0.15),
		[-1, 1],
		[1, 1.05]
	);

	const buttonGlow = interpolate(
		Math.sin(frame * 0.15),
		[-1, 1],
		[0.4, 0.8]
	);

	// Text animations
	const titleOpacity = interpolate(frame, [20, 40], [0, 1], {
		extrapolateRight: 'clamp',
	});

	const ctaOpacity = interpolate(frame, [50, 70], [0, 1], {
		extrapolateRight: 'clamp',
	});

	const ctaY = interpolate(frame, [50, 70], [30, 0], {
		extrapolateRight: 'clamp',
	});

	// Social links animation
	const socialsOpacity = interpolate(frame, [80, 100], [0, 1], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{ backgroundColor: COLORS.backgroundDark }}>
			{/* Background effects */}
			<ParticleBackground
				particleCount={25}
				colors={[COLORS.orange, COLORS.orangeLight]}
				direction="up"
			/>
			<LightLeak intensity={0.2} color={COLORS.orange} position="center" />

			{/* Main content */}
			<AbsoluteFill
				style={{
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'center',
					alignItems: 'center',
					gap: 30,
				}}
			>
				{/* Logo */}
				<div
					style={{
						transform: `scale(${logoSpring})`,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: 20,
					}}
				>
					{/* Logo circle */}
					<div
						style={{
							width: 120,
							height: 120,
							borderRadius: '50%',
							backgroundColor: COLORS.orange,
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							boxShadow: `0 0 60px ${COLORS.orange}60`,
						}}
					>
						<span
							style={{
								fontSize: 60,
								fontWeight: 'bold',
								color: COLORS.white,
								fontFamily: FONTS.heading.family,
							}}
						>
							ES
						</span>
					</div>
				</div>

				{/* Title */}
				<div
					style={{
						opacity: titleOpacity,
						textAlign: 'center',
					}}
				>
					<div
						style={{
							fontFamily: FONTS.heading.family,
							fontSize: FONT_SIZES['2xl'],
							fontWeight: FONTS.heading.weights.bold,
							color: COLORS.white,
						}}
					>
						Ecosistema{' '}
						<span style={{ color: COLORS.orange }}>Startup</span>
					</div>
					<div
						style={{
							fontFamily: FONTS.body.family,
							fontSize: FONT_SIZES.md,
							color: COLORS.grayMedium,
							marginTop: 10,
						}}
					>
						La comunidad que impulsa tu emprendimiento
					</div>
				</div>

				{/* CTA Button */}
				<div
					style={{
						opacity: ctaOpacity,
						transform: `translateY(${ctaY}px) scale(${buttonPulse})`,
						marginTop: 20,
					}}
				>
					<div
						style={{
							padding: '20px 60px',
							backgroundColor: COLORS.orange,
							borderRadius: 50,
							fontFamily: FONTS.heading.family,
							fontSize: FONT_SIZES.lg,
							fontWeight: FONTS.heading.weights.bold,
							color: COLORS.white,
							boxShadow: `0 0 ${40 * buttonGlow}px ${COLORS.orange}`,
							cursor: 'pointer',
						}}
					>
						¡Únete a la comunidad!
					</div>
				</div>

				{/* Website URL */}
				<div
					style={{
						opacity: ctaOpacity,
						transform: `translateY(${ctaY}px)`,
						marginTop: 15,
					}}
				>
					<span
						style={{
							fontFamily: FONTS.body.family,
							fontSize: FONT_SIZES.md,
							color: COLORS.orange,
							letterSpacing: 2,
						}}
					>
						ecosistemastartup.com
					</span>
				</div>

				{/* Social links */}
				<div
					style={{
						display: 'flex',
						gap: 30,
						marginTop: 30,
						opacity: socialsOpacity,
					}}
				>
					{['LinkedIn', 'Twitter', 'Instagram'].map((social, index) => (
						<div
							key={index}
							style={{
								padding: '10px 25px',
								backgroundColor: COLORS.black,
								borderRadius: 25,
								border: `2px solid ${COLORS.grayDark}`,
								fontFamily: FONTS.body.family,
								fontSize: FONT_SIZES.sm,
								color: COLORS.white,
							}}
						>
							{social}
						</div>
					))}
				</div>
			</AbsoluteFill>

			{/* Remotion credit */}
			<div
				style={{
					position: 'absolute',
					bottom: 40,
					left: 0,
					right: 0,
					textAlign: 'center',
					opacity: interpolate(frame, [100, 120], [0, 0.6], {
						extrapolateRight: 'clamp',
					}),
				}}
			>
				<span
					style={{
						fontFamily: FONTS.body.family,
						fontSize: FONT_SIZES.xs,
						color: COLORS.grayMedium,
					}}
				>
					Hecho con{' '}
					<span style={{ color: '#6366F1' }}>Remotion</span>
					{' '}💜
				</span>
			</div>
		</AbsoluteFill>
	);
};
