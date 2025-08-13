# InfraTrack - Public Infrastructure Project Tracker

A modern, responsive React TypeScript application for tracking and managing public infrastructure projects. Built with Vite, Tailwind CSS, and Supabase.

## ✨ Features

### 🚀 Core Functionality
- **Project Management**: View, search, and filter infrastructure projects
- **Real-time Data**: Connected to Supabase for live data updates
- **Progress Tracking**: Visual progress indicators for ongoing projects
- **Timeline View**: Interactive project timelines with milestone tracking
- **Document Management**: View and download project documents

### 🎨 Enhanced User Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Advanced Filtering**: Search by name, location, status, and project type
- **Sorting Options**: Sort projects by name, budget, award date, or status
- **Loading States**: Smooth loading animations and error handling
- **Accessibility**: Keyboard navigation and screen reader support

### 📊 Data Visualization
- **Statistics Dashboard**: Overview of project metrics and completion rates
- **Progress Indicators**: Visual progress bars for project completion
- **Status Distribution**: Breakdown of projects by status
- **Budget Analytics**: Total and average budget calculations

### 🔧 Advanced Features
- **Export Functionality**: Export data in CSV, JSON, and PDF formats
- **Print Support**: Print-friendly project details
- **Share Capability**: Share project information via native sharing
- **Mobile Navigation**: Collapsible mobile menu with smooth animations

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom animations
- **Icons**: Lucide React
- **Database**: Supabase
- **State Management**: React Hooks
- **Type Safety**: TypeScript

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── SearchBar.tsx   # Search and filter controls
│   ├── ProjectCard.tsx # Individual project cards
│   ├── ProjectDetails.tsx # Detailed project view
│   ├── StatsOverview.tsx # Statistics dashboard
│   ├── ProjectTimeline.tsx # Project timeline component
│   ├── LoadingSpinner.tsx # Loading state component
│   ├── ErrorMessage.tsx # Error handling component
│   └── ExportButton.tsx # Data export functionality
├── types/              # TypeScript type definitions
│   └── Project.ts      # Project interface
├── lib/                # Utility libraries
│   └── supabaseClient.ts # Supabase configuration
├── data/               # Mock data and utilities
└── index.css           # Global styles and animations
```

## 🎯 Key Improvements Made

### 1. **Enhanced User Experience**
- Added loading states and error handling
- Implemented smooth animations and transitions
- Improved mobile responsiveness
- Added keyboard navigation support

### 2. **Advanced Filtering & Sorting**
- Multi-criteria search functionality
- Sort by name, budget, date, or status
- Clear filters option
- Real-time search results

### 3. **Data Visualization**
- Progress tracking for ongoing projects
- Timeline visualization with milestones
- Enhanced statistics dashboard
- Budget and completion analytics

### 4. **Export & Sharing**
- Export to CSV, JSON, and PDF formats
- Print-friendly layouts
- Native sharing capabilities
- Document download functionality

### 5. **Performance Optimizations**
- Memoized filtering and sorting
- Efficient re-rendering
- Optimized bundle size
- Lazy loading for better performance

### 6. **Accessibility**
- ARIA labels and roles
- Keyboard navigation
- Screen reader support
- Reduced motion preferences

## 🎨 Customization

### Styling
The application uses Tailwind CSS with custom utility classes. You can customize:
- Color scheme in `tailwind.config.js`
- Animations in `src/index.css`
- Component-specific styles in individual files

### Adding New Features
1. Create new components in `src/components/`
2. Add TypeScript interfaces in `src/types/`
3. Update the main App component as needed
4. Add any required dependencies to `package.json`

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Set environment variables in Netlify dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

---

**Built with ❤️ using modern web technologies**


