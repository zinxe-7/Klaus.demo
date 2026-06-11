---
name: Heritage Precision
colors:
  surface: '#f8f9ff'
  surface-dim: '#d1dbec'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dfe9fa'
  surface-container-highest: '#d9e3f4'
  on-surface: '#121c28'
  on-surface-variant: '#45474c'
  inverse-surface: '#27313e'
  inverse-on-surface: '#eaf1ff'
  outline: '#75777d'
  outline-variant: '#c5c6cd'
  surface-tint: '#535f74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#101c2e'
  on-primary-container: '#79849b'
  inverse-primary: '#bbc7df'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dfe0e0'
  on-secondary-container: '#616363'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#2a1700'
  on-tertiary-container: '#b87500'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e3fc'
  primary-fixed-dim: '#bbc7df'
  on-primary-fixed: '#101c2e'
  on-primary-fixed-variant: '#3c475b'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9ff'
  on-background: '#121c28'
  surface-variant: '#d9e3f4'
  emergency-red: '#DC2626'
  service-blue: '#3170B8'
  surface-muted: '#F3F4F6'
typography:
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  section-gap: 80px
  component-padding: 12px
---

## Brand & Style
The design system is built on a foundation of "Heritage Precision"—a philosophy that balances the 50-year legacy of a family-owned business with the modern technical expertise required for high-end plumbing and HVAC services. The aesthetic is **Corporate / Modern**, leaning heavily into high-contrast layouts and systematic reliability.

The target audience consists of homeowners seeking professional, "one-and-done" solutions. The UI must evoke a sense of immediate relief and absolute trust. This is achieved through a structured grid, authoritative typography, and a deliberate use of safety-oriented color accents. The design avoids "blue-collar" clichés in favor of a polished, service-oriented digital environment that feels as organized as a master technician's truck.

## Colors
The palette is dominated by **Dark Navy (#0A1628)**, which serves as the "foundation" color, used for headers, primary backgrounds, and high-impact sections to establish authority. **White** provides the necessary "cleanliness" associated with plumbing and air quality.

**Warm Amber (#F59E0B)** is the functional accent. It is reserved exclusively for calls to action, urgent "Emergency" flags, and trust indicators (like star ratings). To maintain visual depth, **Service Blue** (extracted from the heritage logo) is used sparingly for icon backgrounds or secondary buttons to bridge the gap between the new professional identity and the established brand history.

## Typography
The typographic system uses a "Power and Precision" pairing. **Montserrat** is the headline face; its geometric construction feels sturdy and architectural. It should be used in Bold weights for all major headings to communicate stability.

**Inter** handles all functional text. Its high x-height and neutral tone ensure that technical service descriptions and reviews are highly legible across all devices. For "Emergency" labels or navigation items, use the uppercase label style with slight letter-spacing to increase visibility against dark backgrounds.

## Layout & Spacing
The layout uses a **12-column fixed grid** for desktop, ensuring content remains centered and readable on large monitors. Vertical rhythm is strictly enforced with an 8px base unit. 

Sections should have generous breathing room (`section-gap`) to allow the high-contrast elements to stand out without feeling cluttered. On mobile, the grid collapses to a single column with 16px side margins. Components like service cards should utilize "Service Padding" (24px-32px) to maintain a premium feel. Use "Emergency Strips"—full-width banners—at the very top of the layout for 24/7 service availability.

## Elevation & Depth
This design system uses **Tonal Layers** combined with **Ambient Shadows** to create a sense of organized hierarchy. 

1.  **Level 0 (Floor):** Pure White or Surface-Muted (#F3F4F6) for the main page background.
2.  **Level 1 (Card):** White surfaces with a very soft, diffused shadow (0px 4px 20px rgba(10, 22, 40, 0.05)).
3.  **Level 2 (Active/Hover):** Cards lift slightly with a more pronounced shadow to indicate interactivity.
4.  **Level 3 (Overlay):** Dark Navy (#0A1628) sections create deep "pockets" of information, where text must be strictly White or Amber for maximum legibility.

Avoid heavy borders; use subtle 1px outlines in light gray (#E5E7EB) for form fields to keep the UI looking modern and airy.

## Shapes
The shape language is **Soft (0.25rem)**. This provides a subtle approachability that softens the "hard" nature of plumbing and HVAC equipment without losing professional rigor. 

-   **Primary Buttons:** Use the standard 0.25rem radius for a precise, "tooled" look.
-   **Service Cards:** Use `rounded-lg` (0.5rem) to make them feel like distinct, safe units of information.
-   **Icons:** Contained within circles or "soft squares" to maintain consistency.
-   **Inputs:** Sharp 0.25rem corners to emphasize accuracy and technical detail.

## Components
-   **Buttons:** Primary buttons use a solid Dark Navy background with White text. "Emergency" buttons must use the Warm Amber background with Black or Dark Navy text for maximum "warning" visibility. 
-   **Service Cards:** White background, `rounded-lg` corners, and a subtle ambient shadow. Icons within cards should use the "Service Blue" for the graphic element.
-   **Trust Badges:** Compact chips with 50% opacity backgrounds and high-contrast text, used to display "50 Years Experience" or "Licensed & Bonded."
-   **Input Fields:** Clean, white backgrounds with Dark Navy labels positioned above the field. Focus states should use a 2px Dark Navy border.
-   **Review List:** Use a "Quote Card" style with the Warm Amber stars prominently displayed at the top right of each entry.
-   **Why Choose Us Icons:** Use 2pt stroke-weight icons. The icons themselves should be a mix of the primary navy and the amber accent to tie the branding together.