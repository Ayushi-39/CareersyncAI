# AI-Powered Interview Coach & Resume Tailor

Master your next interview with AI-powered coaching and personalized resume optimization. Get real-time feedback tailored to your target company's culture and interview style.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Built with React](https://img.shields.io/badge/Built%20with-React%2018-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org)

## 🚀 Features

- **Live Mock Interviews**: Practice with AI-powered mock interviews tailored to your target role
- **Resume Optimization**: Intelligently tailor your resume to match job descriptions
- **Real-Time Feedback**: Get instant insights on your interview performance and communication style
- **Company-Specific Coaching**: AI learns your target company's culture and interview patterns
- **Dark Mode Support**: Seamless dark/light mode switching with persistent preferences
- **Responsive Design**: Works flawlessly on desktop, tablet, and mobile devices
- **Type-Safe**: Built entirely in TypeScript for maximum reliability

## 📋 Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks and concurrent features
- **React Router 6** - Client-side SPA routing
- **TypeScript** - Static type checking for reliability
- **TailwindCSS 3** - Utility-first CSS framework
- **Vite** - Lightning-fast build tool and dev server
- **Radix UI** - Unstyled, accessible component primitives
- **Lucide React** - Beautiful, consistent icon library
- **React Hook Form** - Efficient form state management
- **Zod** - TypeScript-first schema validation

### Backend
- **Express.js** - Minimal, flexible Node.js web framework
- **TypeScript** - End-to-end type safety

### Development & Testing
- **Vitest** - Fast, Vite-native unit testing framework
- **Prettier** - Code formatting consistency
- **PNPM** - Fast, reliable package manager

## 🏗️ Project Structure

```
.
├── client/                          # React SPA frontend
│   ├── pages/                       # Route components
│   │   ├── Index.tsx               # Home page
│   │   ├── LiveInterview.tsx       # Mock interview interface
│   │   ├── ResumeTailor.tsx        # Resume optimization tool
│   │   └── NotFound.tsx            # 404 page
│   ├── components/
│   │   ├── ui/                     # Radix UI component library
│   │   └── Layout.tsx              # Main layout wrapper with navigation
│   ├── hooks/                      # Custom React hooks
│   ├── lib/                        # Utility functions and helpers
│   ├── App.tsx                     # Router configuration
│   ├── global.css                  # TailwindCSS theming and globals
│   └── vite-env.d.ts              # Vite environment types
│
├── server/                          # Express backend
│   ├── routes/                     # API endpoint handlers
│   ├── index.ts                    # Express server setup
│   └── node-build.ts              # Node.js build entry point
│
├── shared/                          # Shared types and interfaces
│   └── api.ts                      # Type-safe API contracts
│
├── tailwind.config.ts              # TailwindCSS configuration
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Frontend build configuration
├── vite.config.server.ts           # Backend build configuration
└── package.json                    # Project dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PNPM 10+

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/interview-coach.git
   cd interview-coach
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```
   
   The application will be available at `http://localhost:8080`

## 📚 Development Commands

```bash
# Start development server (client + server with hot reload)
pnpm dev

# Build for production
pnpm build

# Build frontend only
pnpm build:client

# Build backend only
pnpm build:server

# Start production server
pnpm start

# Run tests
pnpm test

# Run TypeScript type checking
pnpm typecheck

# Format code with Prettier
pnpm format.fix
```

## 🛣️ Available Routes

- **`/`** - Home page with feature overview
- **`/interview`** - Live mock interview simulator
- **`/resume`** - Resume tailor and optimizer
- **`/*`** - 404 Not Found page

## 🏗️ Adding Features

### Create a New API Endpoint

1. **Create a route handler** in `server/routes/my-route.ts`:
   ```typescript
   import { RequestHandler } from "express";
   
   export const handleMyRoute: RequestHandler = (req, res) => {
     res.json({ message: 'Hello from my endpoint!' });
   };
   ```

2. **Register in** `server/index.ts`:
   ```typescript
   import { handleMyRoute } from "./routes/my-route";
   
   app.get("/api/my-endpoint", handleMyRoute);
   ```

3. **Use in React components**:
   ```typescript
   const response = await fetch('/api/my-endpoint');
   const data = await response.json();
   ```

### Create a New Page

1. **Create component** in `client/pages/MyPage.tsx`
2. **Add route in** `client/App.tsx`:
   ```typescript
   <Route path="/my-page" element={<MyPage />} />
   ```

### Customize Theme

Edit `client/global.css` to modify colors and design tokens. All theme variables are defined in the CSS custom properties and referenced by TailwindCSS.

## 🧪 Testing

Run tests with Vitest:
```bash
pnpm test
```

Tests are located alongside source files with `.spec.ts` or `.test.ts` extensions.

## 🎨 UI Component Library

Pre-built Radix UI components are available in `client/components/ui/`. All components are styled with TailwindCSS and support dark mode out of the box.

### Common Components
- `Button` - Primary action button with variants
- `Input` - Form input field
- `Dialog` - Modal dialog
- `Select` - Dropdown select
- `Toast` - Notification system
- `Card` - Content container
- And 40+ more...

## 🚢 Deployment

### Netlify
Automatically deploy to Netlify with the included configuration:
```bash
# Push to your repository, Netlify will build and deploy automatically
git push origin main
```

### Vercel
Deploy to Vercel with one click:
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel automatically detects the configuration and deploys

### Docker
Build a Docker image for deployment:
```bash
docker build -t interview-coach .
docker run -p 8080:8080 interview-coach
```

## 🔒 Environment Variables

Create a `.env.local` file in the root directory:
```
VITE_API_URL=http://localhost:8080
```

Environment variables starting with `VITE_` are exposed to the frontend during build time.

## 📦 Project Features

- **Single-port development** - Both frontend and backend run on port 8080
- **Hot module replacement** - Instant updates without full page reload
- **Type-safe API communication** - Shared type definitions between client and server
- **Accessible components** - Radix UI ensures WCAG 2.1 compliance
- **Dark mode support** - Built-in theme switching with `next-themes`
- **Responsive design** - Mobile-first approach with TailwindCSS

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure:
- Code is formatted with Prettier
- TypeScript passes type checking
- Tests pass with `pnpm test`
- No console errors or warnings

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤖 Built with Fusion Starter

This project uses [Fusion Starter](https://github.com/builder-io/fusion-starter), a production-ready full-stack React template featuring Express, TypeScript, TailwindCSS, and Radix UI.

## 💬 Support

For issues and questions:
- Open an [Issue](https://github.com/yourusername/interview-coach/issues)
- Check existing documentation
- Review the [Fusion Starter docs](https://www.builder.io/c/docs/projects)

## 🙏 Acknowledgments

- [React Router](https://reactrouter.com) for client-side routing
- [Radix UI](https://www.radix-ui.com) for accessible components
- [TailwindCSS](https://tailwindcss.com) for utility styling
- [Vite](https://vitejs.dev) for blazing fast development
