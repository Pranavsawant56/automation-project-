const fs = require('fs');
const path = require('path');

const files = [
  "src/app/layout.tsx",
  "src/components/Footer.tsx",
  "src/components/Navbar.tsx",
  "src/components/sections/AppDownloadSection.tsx",
  "src/components/sections/CtaSection.tsx",
  "src/components/sections/ExperienceSection.tsx",
  "src/components/sections/FaqSection.tsx",
  "src/components/sections/FeaturedCarouselSection.tsx",
  "src/components/sections/FeaturesSection.tsx",
  "src/components/sections/HeroSection.tsx",
  "src/components/sections/TestimonialsSection.tsx"
];

files.forEach(file => {
  const fullPath = path.join(__dirname, file);
  let content = fs.readFileSync(fullPath, 'utf8');
  content = content.replace(/SmartiQo/g, 'Automate');
  fs.writeFileSync(fullPath, content, 'utf8');
});
