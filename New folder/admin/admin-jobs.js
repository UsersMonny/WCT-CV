// Jobs Management JavaScript

let allJobs = [];
let currentEditJobId = null;

document.addEventListener('DOMContentLoaded', function() {
    const user = requireAuth();
    if (!user) return;

    // Display admin name
    const adminNameElement = document.getElementById('adminName');
    if (adminNameElement) {
        adminNameElement.textContent = user.name || 'Admin';
    }

    // Load jobs
    loadJobs();

    // Setup filters
    setupFilters();

    // Setup edit form
    const editForm = document.getElementById('editJobForm');
    if (editForm) {
        editForm.addEventListener('submit', handleEditSubmit);
    }
});

// Load jobs from localStorage
function loadJobs() {
    allJobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    
    // If no jobs exist, add some sample data
    if (allJobs.length === 0) {
        allJobs = getSampleJobs();
        localStorage.setItem('jobs', JSON.stringify(allJobs));
    }
    
    displayJobs(allJobs);
}

// Get sample jobs
function getSampleJobs() {
    return [
        {
            id: 1,
            title: 'Senior Frontend Developer',
            company: 'TechCorp Inc.',
            category: 'technology',
            location: 'San Francisco, CA',
            type: 'full-time',
            salary: '$120k - $150k',
            status: 'active',
            applications: 24,
            postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 2,
            title: 'UX/UI Designer',
            company: 'DesignHub',
            category: 'design',
            location: 'New York, NY',
            type: 'full-time',
            salary: '$90k - $120k',
            status: 'active',
            applications: 18,
            postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 3,
            title: 'Marketing Manager',
            company: 'Growth Labs',
            category: 'marketing',
            location: 'Remote',
            type: 'full-time',
            salary: '$80k - $110k',
            status: 'active',
            applications: 12,
            postedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 4,
            title: 'Data Scientist',
            company: 'AI Solutions',
            category: 'technology',
            location: 'Boston, MA',
            type: 'full-time',
            salary: '$130k - $160k',
            status: 'active',
            applications: 31,
            postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        }
    ];
}

// Display jobs in table
function displayJobs(jobs) {
    const tbody = document.getElementById('jobsTableBody');
    const noJobsMessage = document.getElementById('noJobsMessage');
    
    if (!tbody) return;
    
    if (jobs.length === 0) {
        tbody.innerHTML = '';
        if (noJobsMessage) noJobsMessage.classList.remove('hidden');
        return;
    }
    
    if (noJobsMessage) noJobsMessage.classList.add('hidden');
    
    tbody.innerHTML = jobs.map(job => `
        <tr data-job-id="${job.id}">
            <td><strong>${job.title}</strong></td>
            <td>${job.company}</td>
            <td><span style="text-transform: capitalize;">${job.category}</span></td>
            <td>${job.location}</td>
            <td><span style="text-transform: capitalize;">${job.type}</span></td>
            <td><span class="status-badge ${job.status}">${job.status}</span></td>
            <td>${job.applications || 0}</td>
            <td>${formatDate(job.postedDate)}</td>
            <td>
                <button class="action-btn" onclick="editJob(${job.id})" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn" onclick="viewApplications(${job.id})" title="View Applications">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn delete" onclick="deleteJob(${job.id})" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Setup filters
function setupFilters() {
    const searchInput = document.getElementById('searchJobs');
    const categoryFilter = document.getElementById('filterCategory');
    const statusFilter = document.getElementById('filterStatus');
    
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    
    if (statusFilter) {
        statusFilter.addEventListener('change', applyFilters);
    }
}

// Apply filters
function applyFilters() {
    const searchTerm = document.getElementById('searchJobs').value.toLowerCase();
    const category = document.getElementById('filterCategory').value;
    const status = document.getElementById('filterStatus').value;
    
    let filtered = allJobs;
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(job => 
            job.title.toLowerCase().includes(searchTerm) ||
            job.company.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply category filter
    if (category) {
        filtered = filtered.filter(job => job.category === category);
    }
    
    // Apply status filter
    if (status) {
        filtered = filtered.filter(job => job.status === status);
    }
    
    displayJobs(filtered);
}

// Edit job
function editJob(jobId) {
    const job = allJobs.find(j => j.id === jobId);
    if (!job) return;
    
    currentEditJobId = jobId;
    
    // Populate form
    document.getElementById('editJobId').value = job.id;
    document.getElementById('editJobTitle').value = job.title;
    document.getElementById('editCompany').value = job.company;
    document.getElementById('editStatus').value = job.status;
    
    // Show modal
    document.getElementById('editJobModal').classList.remove('hidden');
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editJobModal').classList.add('hidden');
    currentEditJobId = null;
}

// Handle edit form submission
function handleEditSubmit(e) {
    e.preventDefault();
    
    const jobId = parseInt(document.getElementById('editJobId').value);
    const jobIndex = allJobs.findIndex(j => j.id === jobId);
    
    if (jobIndex === -1) return;
    
    // Update job
    allJobs[jobIndex].title = document.getElementById('editJobTitle').value;
    allJobs[jobIndex].company = document.getElementById('editCompany').value;
    allJobs[jobIndex].status = document.getElementById('editStatus').value;
    
    // Save to localStorage
    localStorage.setItem('jobs', JSON.stringify(allJobs));
    
    // Log activity
    logActivity('Job Updated', `Updated job: ${allJobs[jobIndex].title}`);
    
    // Refresh display
    displayJobs(allJobs);
    
    // Close modal
    closeEditModal();
    
    // Show success message
    alert('Job updated successfully!');
}

// Delete job
function deleteJob(jobId) {
    const job = allJobs.find(j => j.id === jobId);
    if (!job) return;
    
    if (!confirm(`Are you sure you want to delete "${job.title}"?`)) return;
    
    // Remove job
    allJobs = allJobs.filter(j => j.id !== jobId);
    
    // Save to localStorage
    localStorage.setItem('jobs', JSON.stringify(allJobs));
    
    // Update dashboard statistics
    const dashboardData = JSON.parse(localStorage.getItem('dashboardData') || '{}');
    if (dashboardData.totalJobs) {
        dashboardData.totalJobs--;
        localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
    }
    
    // Log activity
    logActivity('Job Deleted', `Deleted job: ${job.title}`);
    
    // Refresh display
    displayJobs(allJobs);
    
    alert('Job deleted successfully!');
}

// View applications for a job
function viewApplications(jobId) {
    const job = allJobs.find(j => j.id === jobId);
    if (!job) return;
    
    alert(`Viewing applications for "${job.title}"\n\nThis will redirect to the applications page filtered by this job.`);
    // In production, this would redirect to applications.html with a filter
    // window.location.href = `applications.html?jobId=${jobId}`;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    
    return date.toLocaleDateString();
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('editJobModal');
    if (e.target === modal) {
        closeEditModal();
    }
});
