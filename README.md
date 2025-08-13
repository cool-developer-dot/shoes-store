# Premium Footwear - E-commerce Website

A modern, responsive e-commerce website built with Next.js, React, TypeScript, and Tailwind CSS. Features a sleek design with smooth animations and a comprehensive shopping experience.

## 🚀 Features

- **Modern Design**: Sleek, dark theme with gradient backgrounds
- **Responsive**: Mobile-first design that works on all devices
- **Performance Optimized**: Fast loading with Next.js optimizations
- **PWA Ready**: Progressive Web App capabilities
- **SEO Optimized**: Built-in SEO features and meta tags
- **Smooth Animations**: Framer Motion animations throughout
- **Product Categories**: Sports, Sneakers, Casual, and Formal shoes
- **Search Functionality**: Advanced search with suggestions
- **Contact Integration**: WhatsApp integration for customer support
- **Order Tracking**: Built-in order tracking system

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React & React Icons
- **3D Graphics**: Three.js (React Three Fiber)
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd premium-footwear
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update the `.env.local` file with your configuration:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   NEXT_PUBLIC_SITE_NAME=Premium Footwear
   NEXT_PUBLIC_CONTACT_EMAIL=support@example.com
   NEXT_PUBLIC_CONTACT_PHONE=+1234567890
   NEXT_PUBLIC_INSTAGRAM=@your-instagram
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment to Vercel

### Automatic Deployment

1. **Connect to Vercel**
   - Push your code to GitHub
   - Connect your repository to Vercel
   - Vercel will automatically detect Next.js and deploy

2. **Environment Variables**
   - Add your environment variables in Vercel dashboard
   - Go to Project Settings → Environment Variables
   - Add the same variables from your `.env.local`

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain
   - Update `NEXT_PUBLIC_SITE_URL` in environment variables

### Manual Deployment

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts**
   - Link to existing project or create new
   - Set environment variables
   - Deploy

## 📁 Project Structure

```
premium-footwear/
├── app/                    # Next.js App Router
│   ├── shop/              # Product category pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable components
├── lib/                   # Utilities and data
├── public/                # Static assets
│   ├── images/           # Product images
│   ├── manifest.json     # PWA manifest
│   ├── robots.txt        # SEO robots
│   └── sw.js            # Service worker
├── next.config.ts        # Next.js configuration
├── vercel.json           # Vercel deployment config
└── package.json          # Dependencies and scripts
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking
- `npm run analyze` - Analyze bundle size
- `npm run clean` - Clean build files

## 🎨 Customization

### Colors and Theme
- Update colors in `app/globals.css`
- Modify gradient backgrounds in components
- Change theme colors in `manifest.json`

### Content
- Update product data in `lib/searchData.ts`
- Modify contact information in components
- Update meta tags in `app/layout.tsx`

### Styling
- Customize Tailwind classes in components
- Add new animations with Framer Motion
- Update responsive breakpoints as needed

## 📱 PWA Features

- **Offline Support**: Service worker for offline functionality
- **Install Prompt**: Users can install as app
- **Push Notifications**: Background sync capabilities
- **App-like Experience**: Full-screen mode and native feel

## 🔍 SEO Features

- **Meta Tags**: Comprehensive meta tags for all pages
- **Sitemap**: Dynamic sitemap generation
- **Robots.txt**: Search engine optimization
- **Open Graph**: Social media sharing optimization
- **Structured Data**: Ready for rich snippets

## 🚀 Performance Optimizations

- **Image Optimization**: Next.js Image component with WebP/AVIF
- **Code Splitting**: Automatic code splitting by Next.js
- **Bundle Optimization**: Optimized imports and tree shaking
- **Caching**: Service worker and HTTP caching
- **Compression**: Gzip compression enabled

## 📞 Support

For support and questions:
- Email: support@example.com
- WhatsApp: +1234567890
- Instagram: @your-instagram

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Built with ❤️ using Next.js, React, and TypeScript**
