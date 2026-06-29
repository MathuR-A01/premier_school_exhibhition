# Premier Schools Exhibition Landing Page

A pixel-perfect, fully responsive landing page for the Premier Schools Exhibition. This project implements a **fluid proportionally scaled desktop design** across all device viewports (desktop, laptop, tablet, and mobile), preserving the exact desktop visual composition, alignment, hierarchy, and columns without stacked layout distortion.

## 🚀 Live Demo & Deployment

This project is ready for one-click deployment on **Vercel**!

### How to Deploy on Vercel:
1. Go to the [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **Add New** > **Project**.
3. Import this GitHub repository: `MathuR-A01/premier_school_exhibhition`.
4. Leave the default settings (Vercel automatically detects the static HTML project).
5. Click **Deploy**.
6. Vercel will host your site live and automatically rebuild/deploy it every time you push new commits to the `main` branch.

---

## ✨ Features & Responsive Architecture

- **Preserved Desktop Layout**: Across all screen sizes, the layout retains the exact same composition:
  - 3-column Hero Section (Text, vertical carousel, Enquire form card).
  - 4-column Statistics wreaths in a single horizontal row.
  - 4-column "Choose the School" cards grid.
  - Horizontal CTA section (Text on left, parents image on right).
  - 5-column Footer in a single horizontal row.
- **Dynamic Viewport Scaling**: Implemented a lightweight viewport controller in the `<head>` of the page that detects mobile/tablet browsers (e.g. Chrome DevTools simulator, iPhone, iPad) and tells the browser to render the page at `1280px` canvas and scale it down to fit the screen size. This resolves all text wrapping, squishing, and layout overlaps.
- **Fluid Typography & Spacing**: Spacing and root sizing are bound to a fluid base (`font-size: clamp(11px, 1.1vw, 16px)`), allowing the layout to shrink or expand proportionally.
- **Copyright Bar Alignment**: Placed the copyright bar inside the main footer container wrapper, ensuring it is contained on all devices with consistent purple margins framing it on the left, right, and bottom.
- **Smooth Slider Controls**: Interactive next/previous scrolling for the "What Makes This Exhibition a Must-Visit" card slider.