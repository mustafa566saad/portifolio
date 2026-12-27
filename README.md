# Mustafa Saad’s portfolio

This is a Next.js App Router site written in TypeScript. Use Node.js 24 and npm. Run `npm ci` to install the locked dependencies, then `npm run dev` to start the development server.

Run `npm run typecheck` for a type check. Run `npm run build` followed by `npm start` to preview the production build.

## Updating the site

- Edit the biography, projects, skills and career history in `app/page.tsx`.
- Replace `public/Mustafa-Saad-SWE.pdf` to update **Open CV**. The two PDFs in the project root are source material. Only the copy in `public/` is served.
- Keep both hero portraits in `public/` aligned to the same 1122 × 1402 frame. The sunglasses in `app/glasses.tsx` use that coordinate system. The About portrait is `public/about.webp`.
- Theme colors and responsive layouts live in `app/globals.css`. The WebGL background lives in `app/sky.ts`. Project and skill animations live in `app/scroll-effects.tsx`.
- Check the project path and all four skill categories on desktop and mobile. Scrolling past the last project briefly clears the viewport before Skills opens. The Skills link skips that transition. With reduced motion enabled, all projects and skill lists should be readable without animation.

The form in `app/contact.tsx` sends real messages to Formspree. Mock the endpoint when testing locally.

<details>
<summary>Contact photograph and edit prompt</summary>

The built-in ImageGen tool isolated the portrait from the supplied sunset photo. The site uses the transparent WebP at `public/contact-portrait.webp`. CSS layers the heading over the shoulders.

> Use this exact user-provided portrait as the edit target. Create one precise photorealistic background-removed cutout on TRUE transparent alpha, for a small portfolio heading. Preserve the man exactly as photographed from behind, head turned to viewer's left, same facial profile, beard, fade haircut, ear, proportions, dark petrol teal overshirt, and pose. Crop tightly to a square head-and-shoulders bust from just above his hair down to his mid-back, with both shoulders, upper arms and the fabric of his back filling the bottom. Subject should fill frame with minimal transparent margin and full head. Refine dark detail, subtle warm peach sunlight along left-facing profile and cool teal light on shirt. Keep realistic photographic texture. Remove absolutely everything else, including sky, beach, water, sand, and other people. No text, no halo or graphic outline, no shadow, no backdrop or checkerboard. Sharp, natural alpha edges around hair and shoulders.

</details>
