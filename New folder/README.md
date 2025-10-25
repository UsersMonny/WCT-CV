# JobSplore - Modern Job Board Application

A beautiful and modern job board web application that helps users find their dream jobs.

## Features

### 🏠 Home Page
- **Hero Section**: Eye-catching welcome message
- **Advanced Search Bar**: Search by job title, keywords, company, and location
- **Job Categories**: Browse jobs by category (Technology, Design, Marketing, Finance, Healthcare, Education)
- **CV Upload**: Upload your CV to get personalized job recommendations
- **Job Listings**: View recommended jobs with detailed information

### 📋 Navigation
- **Home**: Main page with search and job listings
- **Applications**: Track your job applications
- **Profile**: View and manage your profile
- **Sign In**: Access your account

### 🔐 Authentication
Multiple sign-in options:
- Google
- Facebook
- LinkedIn
- GitHub
- Email/Password

### 💼 Job Cards
Each job listing includes:
- Company logo and name
- Job title and location
- Employment type (Full-time, Part-time, etc.)
- Salary range
- Required skills/tags
- Job description
- Posted date
- Apply and bookmark buttons

### 📱 Responsive Design
- Fully responsive layout
- Mobile-friendly navigation
- Optimized for all screen sizes

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables and flexbox/grid
- **JavaScript**: Vanilla JS for interactivity
- **Font Awesome**: Icons library

## File Structure

```
JobSplore/
│
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Getting Started

1. Open `index.html` in your web browser
2. No build process or dependencies required!

## Features in Detail

### Search Functionality
- Search by job title, keywords, or company name
- Filter by location
- Real-time search results

### Category Browsing
- Click on any category card to filter jobs
- Visual feedback on hover
- Job count for each category

### CV Upload
- Drag and drop or click to upload
- Supports PDF, DOC, and DOCX formats
- Maximum file size: 5MB
- Get personalized job recommendations based on your CV

### Job Interactions
- **Bookmark**: Save jobs for later
- **Apply**: Submit applications directly
- **Share**: Share job listings

### Authentication
- Multiple social login options
- Traditional email/password login
- Remember me functionality
- Password recovery option

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #4f46e5;
    --secondary-color: #06b6d4;
    --text-dark: #1f2937;
    --text-light: #6b7280;
    /* ... */
}
```

### Job Listings
Add more jobs by duplicating the `.job-card` structure in `index.html`.

### Categories
Add new categories by adding more `.category-card` elements in the categories grid.

## Future Enhancements

- Backend API integration
- Real authentication system
- Advanced filtering options
- Job alerts and notifications
- Company profiles
- Application tracking system
- Resume builder
- Interview scheduling
- Salary comparison tools

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Contact

For questions or suggestions, please open an issue or contact the development team.

---

**JobSplore** - Find Your Dream Job Today! 🚀
