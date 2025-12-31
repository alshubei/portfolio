# Personal Portfolio Website

A modern, responsive personal portfolio website featuring a digital business card, CV/resume section, and links to your projects, apps, and blogs.

## Goals

This website serves as my professional digital CV and will be hosted at **mokhtar.al-shubei.com** via Vercel. The primary goals are:

- **Professional Digital Presence**: Create a polished, professional online CV that represents my digital identity
- **Accessibility**: Provide an easily accessible, shareable link to my professional profile
- **Comprehensive Information**: Showcase my experience, skills, education, and projects in a well-organized format
- **Modern Design**: Present information in a clean, modern interface that reflects professionalism
- **Print-Ready**: Ensure the CV section is suitable for professional digital printing when needed
- **SEO Optimization**: Make the portfolio discoverable and optimized for search engines
- **Responsive Experience**: Ensure the site works seamlessly across all devices for maximum accessibility
- **Professional Development Focus**: Frame all content around continuous learning, professional growth, and technical skill enhancement
- **Applications Dashboard**: Provide a dedicated section to showcase technical applications and tools developed as part of professional development

## Professional Presentation

This portfolio is designed to be employer-friendly and emphasizes:
- **Continuous Professional Development**: All projects and applications are framed as professional development and learning initiatives
- **Technical Excellence**: Focus on showcasing technical skills and expertise
- **Professional Growth**: Emphasis on continuous learning and skill enhancement
- **Career-Focused**: Professional tone throughout, suitable for sharing with employers and professional networks

## Features

- 🎨 **Modern Design**: Clean, professional design with smooth animations
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- 💼 **Business Card**: Digital business card with contact information and social links
- 📄 **CV Section**: Comprehensive curriculum vitae with experience, skills, and education
- 🚀 **Projects Showcase**: Display links to your apps, blogs, and other projects
- ⚡ **Fast & Lightweight**: Pure HTML, CSS, and JavaScript - no frameworks required
- 🎯 **SEO Friendly**: Semantic HTML structure for better search engine visibility

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime Text, etc.)
- Basic knowledge of HTML/CSS/JavaScript (for customization)

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Customize the content with your personal information

## Customization Guide

### 1. Update Personal Information

Edit `index.html` and replace the placeholder content:

- **Business Card Section**: Update name, title, description, contact info, and social links
- **CV Section**: Add your work experience, skills, education, and achievements
- **Projects Section**: Add links to your apps, blogs, and projects

### 2. Customize Colors

Edit `styles.css` and modify the CSS variables in the `:root` selector:

```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --secondary-color: #8b5cf6;    /* Secondary color */
    --text-primary: #1f2937;       /* Main text color */
    /* ... other variables */
}
```

### 3. Add Your Photo

Replace the avatar placeholder:
- Add an image file (e.g., `avatar.jpg`) to the project folder
- Update the `.avatar-placeholder` in `index.html` to use an `<img>` tag

### 4. Add CV PDF

1. Create a PDF version of your CV
2. Save it as `cv.pdf` in the project root
3. Update the download link in the CV section:
   ```html
   <a href="cv.pdf" class="btn btn-secondary" download>Download CV (PDF)</a>
   ```

### 5. Update Project Links

In the Projects section, replace the placeholder links with your actual:
- Live demo URLs
- GitHub repository links
- App store links
- Blog URLs

## Deployment

### GitHub Pages

1. Push your code to a GitHub repository
2. Go to Settings → Pages
3. Select your branch (usually `main` or `master`)
4. Your site will be available at `https://yourusername.github.io/repository-name`

### Netlify

1. Sign up for a free Netlify account
2. Drag and drop your project folder to Netlify
3. Your site will be live instantly with a custom URL

### Vercel

1. Sign up for a free Vercel account
2. Import your GitHub repository
3. Deploy with one click

### Other Options

- **GitHub Pages**: Free hosting for static sites
- **Netlify**: Free tier with continuous deployment
- **Vercel**: Free hosting with great performance
- **Cloudflare Pages**: Free static site hosting
- **AWS S3 + CloudFront**: Scalable hosting solution

## File Structure

```
personal-portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization Tips

1. **Add More Sections**: You can easily add new sections by copying the structure of existing ones
2. **Add Animations**: The site uses CSS transitions - you can add more in `styles.css`
3. **Add a Contact Form**: Consider adding a contact form using services like Formspree or Netlify Forms
4. **Add Analytics**: Add Google Analytics or other tracking tools to monitor visitors
5. **Optimize Images**: Compress images before adding them to improve load times

## License

This project is open source and available for personal and commercial use.

## Contributing

Feel free to fork this project and customize it for your own portfolio. If you make improvements that could benefit others, pull requests are welcome!

## Support

If you have questions or need help customizing your portfolio, feel free to open an issue or reach out.

---

**Happy coding! 🚀**

