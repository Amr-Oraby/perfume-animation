# Spec Delta

## Purpose

Delivers high-frame-rate, GPU-composited rendering for the interactive hero fragrance carousel on the homepage while preserving its exact visual aesthetic, depth cues, parallax, and wheel/drag interaction physics across high-end and low-powered devices.

## ADDED Requirements

### Requirement: Preserve visual design and interactive physics
The hero carousel SHALL preserve the 10-degree tilted infinite bottle marquee, fish-eye curvature, center-peaking scale and brightness, synchronized rotating clock dial, architectural arch parallax, 3D cursor tilt and hover lift, click-to-navigate fly-out transition, and wheel/pointer momentum fling behavior.

#### Scenario: User drags or scrolls the hero carousel
- **WHEN** a user drags horizontally with pointer/touch or scrolls with a mouse wheel/trackpad on the homepage
- **THEN** the bottles advance continuously with momentum fling and spring settling, and the background clock dial rotates in lockstep with carousel position

#### Scenario: User hovers and clicks a fragrance bottle
- **WHEN** a desktop user hovers a bottle and clicks without dragging beyond the drag threshold
- **THEN** the bottle exhibits 3D gyroscopic tilt and upward float lift on hover, triggers the fly-out transition on click, and navigates to `/dispensa/<slug>`

### Requirement: Eliminate per-frame nested GPU filter thrashing
The hero carousel SHALL avoid combining dynamic per-frame blur filters on bottle wrappers with separate live `drop-shadow` filters on inner bottle images, and SHALL avoid writing per-frame CSS custom properties on the carousel root that force full-subtree style recalculation.

#### Scenario: Steady-state carousel animation frame
- **WHEN** the hero carousel advances a frame during idle drift, wheel scroll, or drag
- **THEN** bottle positioning, rotation, and scale are applied through GPU-composited 3D transforms without forcing layout reads per frame, and parallax/clock-dial transforms update only their target visual elements

#### Scenario: Off-screen bottle culling
- **WHEN** a carousel bottle wraps outside the visible viewport margin
- **THEN** the carousel skips per-frame visual filter and 3D tilt updates for that off-screen bottle until it re-enters the active viewport margin

### Requirement: Visibility-aware and adaptive rendering budget
The hero carousel SHALL suspend its animation loop when the browser tab is hidden and SHALL adapt expensive optical blur effects on low-capability devices or when reduced motion is requested, while maintaining full depth-of-field styling on capable desktop displays.

#### Scenario: Tab becomes hidden and visible again
- **WHEN** the page transitions to `document.hidden === true` and later returns to visible
- **THEN** the animation loop pauses while hidden, consumes zero animation frames in the background, and resumes smoothly without a large delta-time position jump upon returning

#### Scenario: Weak device or reduced motion preference
- **WHEN** the visitor is on a low-capability device (e.g., low CPU core count or constrained memory) or has `prefers-reduced-motion: reduce` enabled
- **THEN** the carousel omits costly per-frame Gaussian blur filters while retaining spatial hierarchy via scale, brightness/opacity, and static shadow grounding
