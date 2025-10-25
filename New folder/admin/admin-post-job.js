// Post Job JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const user = requireAuth();
    if (!user) return;

    // Display admin name
    const adminNameElement = document.getElementById('adminName');
    if (adminNameElement) {
        adminNameElement.textContent = user.name || 'Admin';
    }

    // Handle form submission
    const postJobForm = document.getElementById('postJobForm');
    if (postJobForm) {
        postJobForm.addEventListener('submit', handleJobSubmit);
    }
});

// Handle job submission
function handleJobSubmit(e) {
    e.preventDefault();

    // Get form data
    const jobData = {
        id: Date.now(),
        title: document.getElementById('jobTitle').value.trim(),
        company: document.getElementById('companyName').value.trim(),
        category: document.getElementById('jobCategory').value,
        type: document.getElementById('jobType').value,
        location: document.getElementById('location').value.trim(),
        salary: document.getElementById('salaryRange').value.trim(),
        description: document.getElementById('jobDescription').value.trim(),
        requirements: document.getElementById('requirements').value.trim(),
        benefits: document.getElementById('benefits').value.trim(),
        skills: document.getElementById('skills').value.split(',').map(s => s.trim()).filter(s => s),
        deadline: document.getElementById('applicationDeadline').value,
        status: document.getElementById('jobStatus').value,
        applicationEmail: document.getElementById('applicationEmail').value.trim(),
        applicationUrl: document.getElementById('applicationUrl').value.trim(),
        postedDate: new Date().toISOString(),
        applications: 0
    };

    // Validate required fields
    if (!jobData.title || !jobData.company || !jobData.category || !jobData.type || 
        !jobData.location || !jobData.description || !jobData.requirements) {
        alert('Please fill in all required fields');
        return;
    }

    // Save job to localStorage
    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    jobs.unshift(jobData);
    localStorage.setItem('jobs', JSON.stringify(jobs));

    // Update dashboard statistics
    const dashboardData = getDashboardData();
    dashboardData.totalJobs++;
    localStorage.setItem('dashboardData', JSON.stringify(dashboardData));

    // Log activity
    logActivity('Job Posted', `New job posted: ${jobData.title} at ${jobData.company}`);

    // Show success message
    showSuccessNotification('Job posted successfully!');

    // Redirect to jobs page after a short delay
    setTimeout(() => {
        window.location.href = 'jobs.html';
    }, 1500);
}

// Show success notification
function showSuccessNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-check-circle" style="font-size: 1.5rem;"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Get dashboard data
function getDashboardData() {
    const stored = localStorage.getItem('dashboardData');
    if (stored) {
        return JSON.parse(stored);
    }
    
    return {
        totalJobs: 45,
        totalApplications: 328,
        totalUsers: 1234,
        totalCompanies: 67
    };
}
