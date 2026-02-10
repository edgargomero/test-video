# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Remotion video project using React 19, TypeScript 5, and Tailwind CSS 4. Remotion is a framework for creating videos programmatically using React components.

## Commands

```bash
# Start Remotion Studio (interactive development)
npm run dev

# Render the video
npx remotion render

# Render a specific composition
npx remotion render MyComp out/video.mp4

# Bundle for production
npm run build

# Lint and type-check
npm run lint

# Upgrade Remotion
npm run upgrade
```

## Architecture

### Entry Flow
1. `src/index.ts` - Registers the Remotion root component
2. `src/Root.tsx` - Defines compositions with their dimensions, fps, and duration
3. `src/Composition.tsx` - Contains the actual video component content

### Configuration
- `remotion.config.ts` - Remotion CLI settings (output format, Tailwind integration)
- Tailwind CSS 4 is enabled via `@remotion/tailwind-v4`
- Output format is JPEG, overwrite is enabled by default

### Default Composition Settings
- ID: `MyComp`
- Resolution: 1280x720 (HD)
- FPS: 30
- Duration: 60 frames (2 seconds)

## Remotion Patterns

### Frame-based Animation
Use `useCurrentFrame()` and `useVideoConfig()` hooks for animations:
```tsx
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const frame = useCurrentFrame();
const opacity = interpolate(frame, [0, 30], [0, 1]);
```

### Adding New Compositions
Add new `<Composition>` elements in `src/Root.tsx` with unique IDs.

### Static Assets
Place images, videos, and audio files in `public/` and reference them with `staticFile()`:
```tsx
import { staticFile, Video, Audio, Img } from "remotion";

<Video src={staticFile("video.mp4")} />
```
