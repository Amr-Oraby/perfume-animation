# Spec Delta

## Purpose

Ensures silky, tear-free scrolling and interactive motion across product detail pages, site navigation chrome, and horizontal photo galleries on both desktop and low-powered or touch devices without background CPU waste.

## ADDED Requirements

### Requirement: Lifecycle-safe, route-appropriate smooth scrolling
The site shell SHALL run smooth scroll interpolation only on vertically scrollable routes on non-touch desktop environments, SHALL preserve native browser scrolling on touch devices and when reduced motion is preferred, and SHALL cleanly cancel its animation frame handle on unmount or route deactivation.

#### Scenario: Homepage does not run redundant smooth-scroll frames
- **WHEN** a user is on the non-scrolling homepage (`/`)
- **THEN** no smooth-scroll `requestAnimationFrame` loop runs in the background

#### Scenario: Touch device scrolling on a product detail page
- **WHEN** a user scrolls vertically on `/dispensa/<slug>` using touch input
- **THEN** scrolling is handled natively by the browser compositor without JavaScript wheel/touch hijacking

#### Scenario: Route unmount cleans up animation handles
- **WHEN** the shell unmounts or transitions away from a scrollable route
- **THEN** all active smooth-scroll animation frame callbacks and listeners are cancelled with zero leaked loops

### Requirement: Demand-driven 3D tilt and bounded scroll hero updates
The product detail page SHALL run its 3D bottle gyroscopic tilt animation only while pointer tilt is actively moving or settling toward rest, SHALL disable pointer-tilt animation on touch-only inputs or when the hero is scrolled out of view, and SHALL skip redundant hero scroll progress style writes once scroll progress has clamped at its bounds.

#### Scenario: Idle or scrolled product detail page
- **WHEN** the user stops moving the pointer over the product hero or scrolls past the hero scroll transition range
- **THEN** the 3D tilt animation loop settles to rest and stops requesting animation frames, and further vertical scrolling triggers zero hero `--ph` DOM style mutations

#### Scenario: Scrolling through the product hero transition range
- **WHEN** the user scrolls within the hero scroll transition range (`0` to `40%` of viewport height)
- **THEN** the hero title, metadata, and 3D bottle animate smoothly in sync with scroll position using cached viewport measurements

### Requirement: Compositor-only header scroll transitions
The fixed site header SHALL transition between its top-of-page and scrolled states without animating layout properties (such as vertical padding) and SHALL minimize full-viewport backdrop compositing overhead during active scroll on weak devices while preserving its dark obsidian glass aesthetic.

#### Scenario: User scrolls past header threshold
- **WHEN** vertical scroll crosses the header scroll threshold (`40px`)
- **THEN** the header transitions smoothly via compositor-friendly properties (`transform`, `opacity`, `background-color`, `border-color`) without triggering layout reflow during scroll

### Requirement: Stutter-free infinite photo gallery dragging
The product detail horizontal photo gallery SHALL maintain continuous animation state across pointer-down, drag, and pointer-up transitions without recreating resize observers or cancelling active animation loops during drag state toggles, and SHALL preserve parallax and keyboard arrow navigation.

#### Scenario: User initiates and releases a horizontal gallery drag
- **WHEN** a user presses, drags, and flings the photo gallery horizontally
- **THEN** the gallery tracks pointer movement and decays momentum smoothly without observer teardown, layout thrashing, or a frame drop on press/release
