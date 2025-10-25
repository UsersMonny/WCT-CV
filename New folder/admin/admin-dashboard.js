// Admin Dashboard JavaScript

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    const user = requireAuth();
    if (!user) return;

    // Display admin name
    const adminNameElement = document.getElementById('adminName');
    if (adminNameElement) {
        adminNameElement.textContent = user.name || 'Admin';
    }

    // Load dashboard data
    loadDashboardData();
    loadRecentActivities();
});

// Load dashboard statistics
function loadDashboardData() {
    // In production, this would fetch from an API
    // For now, we'll use demo data stored in localStorage
    
    const dashboardData = getDashboardData();
    
    // Update statistics
    updateStatistic('totalJobs', dashboardData.totalJobs);
    updateStatistic('totalApplications', dashboardData.totalApplications);
    updateStatistic('totalUsers', dashboardData.totalUsers);
    updateStatistic('totalCompanies', dashboardData.totalCompanies);
}

// Get dashboard data from localStorage or use defaults
function getDashboardData() {
    const stored = localStorage.getItem('dashboardData');
    if (stored) {
        return JSON.parse(stored);
    }
    
    // Default data
    const defaultData = {
        totalJobs: 45,
        totalApplications: 328,
        totalUsers: 1234,
        totalCompanies: 67
    };
    
    localStorage.setItem('dashboardData', JSON.stringify(defaultData));
    return defaultData;
}

// Update a statistic element
function updateStatistic(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        // Animate the number
        animateValue(element, 0, value, 1000);
    }
}

// Animate number counting
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Load recent activities
function loadRecentActivities() {
    const activities = JSON.parse(localStorage.getItem('adminActivities') || '[]');
    const activityList = document.getElementById('activityList');
    
    if (!activityList) return;
    
    if (activities.length === 0) {
        activityList.innerHTML = '<li class="activity-item"><p>No recent activities</p></li>';
        return;
    }
    
    // Display last 5 activities
    const recentActivities = activities.slice(0, 5);
    activityList.innerHTML = recentActivities.map(activity => `
        <li class="activity-item">
            <h4>${activity.action}</h4>
            <p>${activity.description}</p>
            <small>${formatTimeAgo(activity.timestamp)}</small>
        </li>
    `).join('');
}

// Format timestamp to "time ago" format
function formatTimeAgo(timestamp) {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInSeconds = Math.floor((now - past) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    return past.toLocaleDateString();
}

// Generate report function
function generateReport() {
    const dashboardData = getDashboardData();
    
    const report = `
JobSplore Admin Report
Generated: ${new Date().toLocaleString()}

=================================
STATISTICS SUMMARY
=================================
Total Jobs Posted: ${dashboardData.totalJobs}
Total Applications: ${dashboardData.totalApplications}
Total Users: ${dashboardData.totalUsers}
Active Companies: ${dashboardData.totalCompanies}

=================================
PERFORMANCE METRICS
=================================
Average Applications per Job: ${Math.round(dashboardData.totalApplications / dashboardData.totalJobs)}
User Growth Rate: +8%
Application Growth Rate: +23%
Job Posting Growth Rate: +12%

=================================
`;

    // Create a blob and download
    const blob = new Blob([report], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jobsplore-report-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    // Log activity
    logActivity('Report Generated', 'Admin generated a system report');
    
    alert('Report generated and downloaded successfully!');
}

// Handle action buttons
document.addEventListener('click', function(e) {
    if (e.target.closest('.action-btn.delete')) {
        const row = e.target.closest('tr');
        const jobTitle = row.querySelector('td:first-child').textContent;
        
        if (confirm(`Are you sure you want to delete "${jobTitle}"?`)) {
            row.remove();
            logActivity('Job Deleted', `Deleted job: ${jobTitle}`);
            alert('Job deleted successfully!');
            
            // Update statistics
            const dashboardData = getDashboardData();
            dashboardData.totalJobs--;
            localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
            updateStatistic('totalJobs', dashboardData.totalJobs);
        }
    }
    
    if (e.target.closest('.action-btn:not(.delete)')) {
        const row = e.target.closest('tr');
        const jobTitle = row.querySelector('td:first-child').textContent;
        alert(`Edit functionality for "${jobTitle}" will be implemented in the job management page.`);
    }
});

// Refresh dashboard data every 30 seconds
setInterval(loadRecentActivities, 30000);
