# Personal Portfolio

My online CV and professional portfolio. Hosted at mokhtar.al-shubei.com via Vercel.

This is basically my digital business card - a place to showcase my work, experience, and the apps I've built. It's a simple static site (HTML/CSS/JS) that I can easily update and maintain.

## What's in here

- Digital business card with contact info
- Full CV section with experience, skills, education
- Projects showcase
- Applications dashboard for the tools/apps I've built
- All responsive and works on mobile

## Tech stack

Just vanilla HTML, CSS, and JavaScript. No frameworks, no build process, no dependencies.

**Why no framework?** This is a static portfolio site - mostly content, some smooth scrolling, and a mobile menu. I don't need React, Vue, or any of that. Adding a framework would mean:
- Slower load times (framework overhead)
- More complexity (build tools, dependencies)
- Over-engineering for what's essentially a fancy business card

Sometimes the right tool is the simplest one. This loads fast, works everywhere, and I can update it in seconds without dealing with npm or webpack. If I need more interactivity later, I'll add it. But for now, vanilla JS does everything I need.

## Setup

1. Clone the repo
2. Open `index.html` in a browser
3. Edit the content to match my info

That's it. No npm install, no build steps, nothing fancy.

## Customization

Most of my content is in `index.html`. The styling is in `styles.css` using CSS variables, so I can easily change colors by updating the `:root` section.

To add my photo, I just replace the avatar placeholder with an `<img>` tag pointing to my image file.

For the CV PDF download, I add a `cv.pdf` file and update the link in the CV section.

## Deployment

I'm using Vercel, but this can be deployed anywhere that serves static files:
- Vercel (what I use)
- Netlify
- GitHub Pages
- Cloudflare Pages
- Any static hosting really

Just point it at the `index.html` file and it's good to go.

## File structure

```
personal-portfolio/
├── index.html    # Main HTML
├── styles.css    # All the styling
├── script.js     # JS for smooth scrolling, mobile menu, etc.
└── README.md     # This file
```

Pretty straightforward.

## Notes

The site is designed to be employer-friendly - everything is framed around professional development and continuous learning. Projects are presented as technical work and skill-building, not "side projects" that might raise eyebrows.

The applications section is set up as a dashboard where I can showcase the apps I build. It's ready to go, just needs the actual app links added. 

And trust me, when I add those apps - they're going to blow your mind. Stay tuned.

---

Built for my professional presence online. Feel free to fork and use it for your own.
