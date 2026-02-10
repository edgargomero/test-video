import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface TypewriterTextProps {
	text: string;
	startFrame?: number;
	charsPerFrame?: number;
	style?: React.CSSProperties;
	className?: string;
	showCursor?: boolean;
	cursorColor?: string;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
	text,
	startFrame = 0,
	charsPerFrame = 0.5,
	style,
	className,
	showCursor = true,
	cursorColor = '#FF6600',
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const adjustedFrame = Math.max(0, frame - startFrame);
	const charsToShow = Math.floor(adjustedFrame * charsPerFrame);
	const visibleText = text.slice(0, charsToShow);
	const isComplete = charsToShow >= text.length;

	// Cursor blink animation
	const cursorOpacity = isComplete
		? interpolate(Math.sin(frame * 0.3), [-1, 1], [0, 1])
		: 1;

	// Spring animation for text appearance
	const textScale = spring({
		frame: adjustedFrame,
		fps,
		config: {
			damping: 100,
			stiffness: 200,
			mass: 0.5,
		},
	});

	return (
		<span
			className={className}
			style={{
				display: 'inline-block',
				transform: `scale(${textScale})`,
				...style,
			}}
		>
			{visibleText}
			{showCursor && (
				<span
					style={{
						opacity: cursorOpacity,
						color: cursorColor,
						marginLeft: 2,
					}}
				>
					|
				</span>
			)}
		</span>
	);
};
