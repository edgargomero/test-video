import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from 'remotion';
import {
	IntroHookScene,
	ProblemScene,
	SolutionRevealScene,
	CommunityBenefitsScene,
	TransitionToRemotionScene,
	ShowcaseTransitionsScene,
	ShowcaseMediaScene,
	ShowcaseChartsScene,
	ShowcaseTypographyScene,
	ShowcaseEffectsScene,
	OutroScene,
} from './scenes';
import { COLORS } from './constants/colors';

// Scene configuration with durations (in frames at 30fps)
const SCENES = [
	{ id: 'intro', Component: IntroHookScene, duration: 120 },        // 4s
	{ id: 'problem', Component: ProblemScene, duration: 150 },        // 5s
	{ id: 'solution', Component: SolutionRevealScene, duration: 120 }, // 4s
	{ id: 'benefits', Component: CommunityBenefitsScene, duration: 150 }, // 5s
	{ id: 'toRemotion', Component: TransitionToRemotionScene, duration: 90 }, // 3s
	{ id: 'transitions', Component: ShowcaseTransitionsScene, duration: 150 }, // 5s
	{ id: 'media', Component: ShowcaseMediaScene, duration: 150 },    // 5s
	{ id: 'charts', Component: ShowcaseChartsScene, duration: 150 },  // 5s
	{ id: 'typography', Component: ShowcaseTypographyScene, duration: 120 }, // 4s
	{ id: 'effects', Component: ShowcaseEffectsScene, duration: 120 }, // 4s
	{ id: 'outro', Component: OutroScene, duration: 150 },            // 5s
] as const;

// Transition duration between scenes
const TRANSITION_DURATION = 20;

// Calculate start frames for each scene
const getSceneStartFrame = (index: number): number => {
	let startFrame = 0;
	for (let i = 0; i < index; i++) {
		startFrame += SCENES[i].duration - TRANSITION_DURATION;
	}
	return startFrame;
};

// Transition component
interface TransitionProps {
	type: 'fade' | 'slide' | 'wipe' | 'flip' | 'clockWipe';
	progress: number;
	children: React.ReactNode;
}

const Transition: React.FC<TransitionProps> = ({ type, progress, children }) => {
	const getTransitionStyle = (): React.CSSProperties => {
		switch (type) {
			case 'fade':
				return { opacity: progress };
			case 'slide':
				return {
					transform: `translateX(${(1 - progress) * 100}%)`,
				};
			case 'wipe':
				return {
					clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)`,
				};
			case 'flip':
				return {
					transform: `perspective(1000px) rotateY(${(1 - progress) * 90}deg)`,
				};
			case 'clockWipe':
				const angle = progress * 360;
				return {
					clipPath: `polygon(50% 50%, 50% 0%, ${angle > 90 ? '100% 0%' : `${50 + 50 * Math.tan((angle * Math.PI) / 180)}% 0%`}, ${angle > 90 ? (angle > 180 ? (angle > 270 ? `${50 - 50 * Math.tan(((360 - angle) * Math.PI) / 180)}% 0%` : '0% 0%, 0% 100%') : '100% 0%, 100% 100%') : ''} ${angle > 180 ? (angle > 270 ? '0% 0%' : `0% ${50 - 50 * Math.tan(((angle - 180) * Math.PI) / 180)}%`) : ''}, 50% 50%)`,
				};
			default:
				return { opacity: progress };
		}
	};

	return (
		<div
			style={{
				position: 'absolute',
				top: 0,
				left: 0,
				right: 0,
				bottom: 0,
				...getTransitionStyle(),
			}}
		>
			{children}
		</div>
	);
};

// Transition types for each scene
const TRANSITION_TYPES: Array<'fade' | 'slide' | 'wipe' | 'flip' | 'clockWipe'> = [
	'fade',
	'slide',
	'wipe',
	'fade',
	'slide',
	'wipe',
	'flip',
	'fade',
	'slide',
	'wipe',
	'fade',
];

export const EcosistemaPresentation: React.FC = () => {
	const frame = useCurrentFrame();

	return (
		<AbsoluteFill style={{ backgroundColor: COLORS.backgroundDark }}>
			{SCENES.map((scene, index) => {
				const startFrame = getSceneStartFrame(index);
				const endFrame = startFrame + scene.duration;
				const { Component } = scene;

				// Calculate transition progress for fade in
				const transitionIn = interpolate(
					frame,
					[startFrame, startFrame + TRANSITION_DURATION],
					[0, 1],
					{ extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
				);

				// Calculate transition progress for fade out
				const transitionOut = interpolate(
					frame,
					[endFrame - TRANSITION_DURATION, endFrame],
					[1, 0],
					{ extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
				);

				return (
					<Sequence
						key={scene.id}
						from={startFrame}
						durationInFrames={scene.duration}
						name={scene.id}
					>
						<Transition
							type={TRANSITION_TYPES[index]}
							progress={index === 0 ? transitionIn : transitionIn}
						>
							<AbsoluteFill
								style={{
									opacity: index === SCENES.length - 1 ? 1 : transitionOut,
								}}
							>
								<Component durationInFrames={scene.duration} />
							</AbsoluteFill>
						</Transition>
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};

// Calculate total duration
export const TOTAL_DURATION = SCENES.reduce((total, scene, index) => {
	if (index === 0) return scene.duration;
	return total + scene.duration - TRANSITION_DURATION;
}, 0);
