import React, { useMemo } from 'react';
import { useCurrentFrame, interpolate, random } from 'remotion';
import { COLORS } from '../constants/colors';

interface Particle {
	id: number;
	x: number;
	y: number;
	size: number;
	speed: number;
	opacity: number;
	color: string;
}

interface ParticleBackgroundProps {
	particleCount?: number;
	colors?: string[];
	width?: number;
	height?: number;
	direction?: 'up' | 'down' | 'left' | 'right' | 'random';
	style?: React.CSSProperties;
}

export const ParticleBackground: React.FC<ParticleBackgroundProps> = ({
	particleCount = 50,
	colors = [COLORS.orange, COLORS.orangeLight, COLORS.white],
	width = 1920,
	height = 1080,
	direction = 'up',
	style,
}) => {
	const frame = useCurrentFrame();

	// Generate particles once using useMemo
	const particles = useMemo<Particle[]>(() => {
		return Array.from({ length: particleCount }, (_, i) => ({
			id: i,
			x: random(`particle-x-${i}`) * width,
			y: random(`particle-y-${i}`) * height,
			size: random(`particle-size-${i}`) * 6 + 2,
			speed: random(`particle-speed-${i}`) * 2 + 0.5,
			opacity: random(`particle-opacity-${i}`) * 0.6 + 0.2,
			color: colors[Math.floor(random(`particle-color-${i}`) * colors.length)],
		}));
	}, [particleCount, width, height, colors]);

	const getParticlePosition = (particle: Particle) => {
		const movement = frame * particle.speed;

		switch (direction) {
			case 'up':
				return {
					x: particle.x,
					y: (particle.y - movement + height) % height,
				};
			case 'down':
				return {
					x: particle.x,
					y: (particle.y + movement) % height,
				};
			case 'left':
				return {
					x: (particle.x - movement + width) % width,
					y: particle.y,
				};
			case 'right':
				return {
					x: (particle.x + movement) % width,
					y: particle.y,
				};
			case 'random':
				return {
					x:
						particle.x +
						Math.sin(frame * 0.02 + particle.id) * 30,
					y: (particle.y - movement + height) % height,
				};
			default:
				return { x: particle.x, y: particle.y };
		}
	};

	return (
		<div
			style={{
				position: 'absolute',
				top: 0,
				left: 0,
				width,
				height,
				overflow: 'hidden',
				pointerEvents: 'none',
				...style,
			}}
		>
			{particles.map((particle) => {
				const pos = getParticlePosition(particle);
				const pulseOpacity = interpolate(
					Math.sin(frame * 0.05 + particle.id),
					[-1, 1],
					[particle.opacity * 0.5, particle.opacity]
				);

				return (
					<div
						key={particle.id}
						style={{
							position: 'absolute',
							left: pos.x,
							top: pos.y,
							width: particle.size,
							height: particle.size,
							borderRadius: '50%',
							backgroundColor: particle.color,
							opacity: pulseOpacity,
							boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
						}}
					/>
				);
			})}
		</div>
	);
};

// Light leak overlay effect
interface LightLeakProps {
	intensity?: number;
	color?: string;
	position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
}

export const LightLeak: React.FC<LightLeakProps> = ({
	intensity = 0.3,
	color = COLORS.orange,
	position = 'top-right',
}) => {
	const frame = useCurrentFrame();

	const pulseIntensity = interpolate(
		Math.sin(frame * 0.03),
		[-1, 1],
		[intensity * 0.5, intensity]
	);

	const positionStyles: Record<string, React.CSSProperties> = {
		'top-left': { top: '-20%', left: '-20%' },
		'top-right': { top: '-20%', right: '-20%' },
		'bottom-left': { bottom: '-20%', left: '-20%' },
		'bottom-right': { bottom: '-20%', right: '-20%' },
		center: { top: '30%', left: '30%' },
	};

	return (
		<div
			style={{
				position: 'absolute',
				width: '60%',
				height: '60%',
				background: `radial-gradient(ellipse at center, ${color} 0%, transparent 70%)`,
				opacity: pulseIntensity,
				pointerEvents: 'none',
				mixBlendMode: 'screen',
				filter: 'blur(60px)',
				...positionStyles[position],
			}}
		/>
	);
};
