# JobSplore Admin Dashboard

A comprehensive admin panel for managing the JobSplore job board platform.

## 🔐 Authentication System

### Demo Credentials
- **Email:** admin@jobsplore.com
- **Password:** admin123

### Security Features
- Session-based authentication using localStorage
- Protected routes that redirect to login if not authenticated
- Activity logging for all admin actions
- Logout functionality
- Remember me option

## 📁 File Structure

```
admin/
├── login.html              # Admin login page
├── dashboard.html          # Main dashboard with statistics
├── jobs.html               # Job management (list, edit, delete)
├── post-job.html           # Create new job postings
├── applications.html       # Application management (coming soon)
├── users.html              # User management (coming soon)
├── admin-styles.css        # Admin-specific styles
├── admin-auth.js           # Authentication logic
├── admin-dashboard.js      # Dashboard functionality
├── admin-jobs.js           # Job management logic
├── admin-post-job.js       # Job posting logic
└── README.md               # This file
```

## ✨ Features

### 1. **Admin Login** (`login.html`)
- Secure login form with email and password
- Password visibility toggle
- Remember me functionality
- Error handling with visual feedback
- Demo credentials displayed for testing
- Shake animation on failed login
- Activity logging for login attempts

### 2. **Dashboard** (`dashboard.html`)
- **Statistics Cards:**
  - Total Jobs Posted
  - Total Applications
  - Total Users
  - Active Companies
  - Growth percentages
  
- **Recent Jobs Table:**
  - View all recent job postings
  - Quick edit and delete actions
  - Status badges (Active, Pending, Inactive)
  - Application counts per job
  
- **Recent Activity Feed:**
  - Real-time activity log
  - Timestamps with "time ago" format
  - Action descriptions
  
- **Quick Actions:**
  - Post New Job
  - View Applications
  - Manage Users
  - Generate Report

### 3. **Job Management** (`jobs.html`)
- **Job Listing:**
  - Comprehensive table view
  - Search by title or company
  - Filter by category
  - Filter by status
  - Sort functionality
  
- **Actions:**
  - Edit job details
  - View applications
  - Delete jobs
  - Change job status
  
- **Job Information Displayed:**
  - Job title
  - Company name
  - Category
  - Location
  - Job type
  - Status
  - Application count
  - Posted date

### 4. **Post New Job** (`post-job.html`)
- **Comprehensive Form:**
  - Basic Information (title, company, category, type)
  - Location and salary range
  - Detailed job description
  - Requirements and qualifications
  - Benefits and perks
  - Required skills (comma-separated tags)
  - Application deadline
  - Job status (Active, Draft, Closed)
  - Application email and URL
  
- **Form Validation:**
  - Required field validation
  - Email format validation
  - URL format validation
  
- **Actions:**
  - Save as Draft
  - Post Job (Active)
  - Cancel

## 🎨 Design Features

### Color Scheme
- Primary: Purple gradient (#667eea to #764ba2)
- Success: Green (#10b981)
- Warning: Orange (#f59e0b)
- Danger: Red (#ef4444)
- Background: Light gray (#f3f4f6)

### UI Components
- Modern gradient buttons
- Hover effects and animations
- Status badges with color coding
- Responsive tables
- Modal dialogs
- Toast notifications
- Loading animations
- Icon integration (Font Awesome)

### Responsive Design
- Desktop-first approach
- Tablet optimization
- Mobile-friendly navigation
- Collapsible menus
- Flexible grids

## 🔧 Technical Implementation

### Data Storage
Currently uses **localStorage** for demo purposes:
- `adminToken`: Authentication token
- `adminUser`: Admin user information
- `adminActivities`: Activity log
- `dashboardData`: Statistics data
- `jobs`: Job postings array

### Authentication Flow
1. User enters credentials on login page
2. Credentials validated against demo credentials
3. Token generated and stored in localStorage
4. User redirected to dashboard
5. All admin pages check for valid token
6. Logout clears token and redirects to login

### Activity Logging
All admin actions are logged with:
- Action type
- Description
- Timestamp
- User who performed the action

Logs are stored in localStorage and displayed in the dashboard.

## 🚀 Getting Started

### Access the Admin Panel
1. Navigate to `/admin/login.html`
2. Enter demo credentials:
   - Email: admin@jobsplore.com
   - Password: admin123
3. Click "Sign In"

### Post a New Job
1. From dashboard, click "Post New Job"
2. Fill in all required fields (marked with *)
3. Add optional information (salary, benefits, etc.)
4. Choose job status (Active/Draft/Closed)
5. Click "Post Job"

### Manage Existing Jobs
1. Navigate to "Jobs" from the menu
2. Use search and filters to find jobs
3. Click edit icon to modify job details
4. Click delete icon to remove a job
5. Click eye icon to view applications

### View Dashboard Statistics
1. Dashboard shows real-time statistics
2. Numbers animate on page load
3. Growth percentages show trends
4. Recent activity updates automatically

## 📊 Future Enhancements

### Planned Features
- [ ] Application management interface
- [ ] User management system
- [ ] Advanced analytics and charts
- [ ] Email notification system
- [ ] Bulk job operations
- [ ] Export data to CSV/PDF
- [ ] Role-based permissions
- [ ] Two-factor authentication
- [ ] API integration
- [ ] Real-time notifications

### Backend Integration
When connecting to a backend:
1. Replace localStorage with API calls
2. Implement proper JWT authentication
3. Add server-side validation
4. Set up database connections
5. Implement file upload for company logos
6. Add email service integration
7. Set up real-time updates with WebSockets

## 🔒 Security Considerations

### Current Implementation (Demo)
- Client-side authentication (not secure for production)
- localStorage for session management
- No encryption
- Demo credentials hardcoded

### Production Requirements
- Server-side authentication
- Secure password hashing (bcrypt)
- JWT tokens with expiration
- HTTPS only
- CSRF protection
- Rate limiting
- Input sanitization
- SQL injection prevention
- XSS protection
- Session timeout
- Audit logging

## 📝 Usage Examples

### Adding a New Job
```javascript
// Job data structure
{
    id: 1234567890,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    category: "technology",
    type: "full-time",
    location: "San Francisco, CA",
    salary: "$120k - $150k",
    description: "Job description...",
    requirements: "Requirements...",
    benefits: "Benefits...",
    skills: ["React", "TypeScript", "CSS"],
    deadline: "2025-12-31",
    status: "active",
    applicationEmail: "careers@techcorp.com",
    applicationUrl: "https://techcorp.com/careers",
    postedDate: "2025-10-23T09:00:00.000Z",
    applications: 0
}
```

### Filtering Jobs
```javascript
// Filter by category
jobs.filter(job => job.category === 'technology')

// Search by title
jobs.filter(job => job.title.toLowerCase().includes(searchTerm))

// Filter by status
jobs.filter(job => job.status === 'active')
```

## 🛠 Customization

### Changing Colors
Edit `admin-styles.css`:
```css
.admin-header {
    background: linear-gradient(135deg, #YOUR_COLOR_1, #YOUR_COLOR_2);
}
```

### Adding New Admin Pages
1. Create new HTML file in `/admin/` folder
2. Include admin header and navigation
3. Add authentication check
4. Create corresponding JavaScript file
5. Update navigation menu in all pages

### Modifying Job Fields
1. Update form in `post-job.html`
2. Update validation in `admin-post-job.js`
3. Update table columns in `jobs.html`
4. Update display logic in `admin-jobs.js`

## 📞 Support

For questions or issues:
1. Check this README
2. Review the code comments
3. Test with demo credentials
4. Check browser console for errors

## 📄 License

This admin panel is part of the JobSplore project and follows the same license terms.

---

**JobSplore Admin Dashboard** - Powerful tools for managing your job board platform 🚀
