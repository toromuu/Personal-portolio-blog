# Diego A. Toro Ramírez - Portfolio

![Portfolio](https://img.shields.io/badge/Portfolio-Live-success?style=flat&logo=netlify)
![Deploy Status](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat&logo=netlify)

---

**Cloud & DevOps & Site Reliability Engineer** with 4+ years of experience designing and optimizing secure, scalable AWS solutions.

[Live Demo](https://toromuu.netlify.app/)

## **Stack**  
### **Frontend**  
![Astro](https://img.shields.io/badge/Astro-FF5D01?logo=astro&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)

### **Tools**  
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?logo=prettier&logoColor=black)

## **Project structure**
```
public/
└── svg/           # Technology logos
src/
├── components/
|    ├── contact.astro
|    ├── footer.astro
|    ├── home.astro
|    ├── logoWall.astro
|    ├── nav.astro
|    └── projects.astro
├── layouts/
|    └── Layout.astro
├── React/
|    ├── LetterGlitch.tsx
|    ├── LikeButton.tsx
|    └── SkillsList.tsx
└── pages/
     └── index.astro
```

## **Local Development** 

### Prerequisites
- Node.js 20 or higher
- npm or pnpm

### Setup

1. Clone the repo:  
```bash
git clone https://github.com/toromuu/portfolio
cd portfolio
```

2. Install dependencies:
```bash  
npm install
```

3. Start the development server:
```bash  
npm run dev
```

The site will be available at `http://localhost:4321`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## **Deployment to Netlify**

### Option 1: Deploy via Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Initialize and deploy:
```bash
netlify init
netlify deploy --prod
```

### Option 2: Deploy via Git

1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 20
6. Click "Deploy site"

### Custom Domain (Optional)

After deployment, you can configure a custom domain in Netlify:
1. Go to Site settings → Domain management
2. Add your custom domain
3. Configure DNS settings as instructed

## **Features**

- 🎨 Modern, dark-themed design
- 📱 Fully responsive
- ⚡ Fast performance with Astro
- 🔧 Interactive skills showcase
- 📊 Project portfolio with live demos
- 📬 Contact form integration
- 🎭 Smooth animations and transitions

## **Contact**

- **Email**: diegoalejandrotoro@hotmail.com
- **GitHub**: [toromuu](https://github.com/toromuu)
- **LinkedIn**: [diego-alejandro-toro-ramirez](https://www.linkedin.com/in/diego-alejandro-toro-ramirez/)
- **Location**: Valencia, Spain

## **License**

This project is based on the [Portfolio template](https://github.com/gothsec/portfolio) by Oscar Hernandez, licensed under the [MIT License](https://opensource.org/licenses/mit).

Copyright © 2025 Diego A. Toro Ramírez. All rights reserved.
