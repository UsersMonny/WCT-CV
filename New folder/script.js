// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Header scroll effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const signinModal = document.getElementById('signinModal');
    const closeModalBtn = document.getElementById('closeModal');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');

    // Handle navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            // Handle sign in modal
            if (targetId === 'signin') {
                signinModal.classList.remove('hidden');
                return;
            }

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Show target section
            sections.forEach(section => {
                if (section.id === targetId) {
                    section.classList.remove('hidden');
                } else {
                    section.classList.add('hidden');
                }
            });

            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navMenu.style.display = 'none';
            }
        });
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        if (navMenu.style.display === 'flex') {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.backgroundColor = 'white';
            navMenu.style.padding = '1rem';
            navMenu.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        }
    });

    // Close modal
    closeModalBtn.addEventListener('click', function() {
        signinModal.classList.add('hidden');
    });

    // Close modal when clicking outside
    signinModal.addEventListener('click', function(e) {
        if (e.target === signinModal) {
            signinModal.classList.add('hidden');
        }
    });

    // Search functionality
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.getElementById('searchInput');
    const locationInput = document.getElementById('locationInput');

    searchBtn.addEventListener('click', function() {
        const searchTerm = searchInput.value.trim();
        const location = locationInput.value.trim();
        
        if (searchTerm || location) {
            alert(`Searching for: ${searchTerm || 'All jobs'} in ${location || 'All locations'}`);
            // In a real application, this would trigger an API call
        } else {
            alert('Please enter a job title or location to search');
        }
    });

    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            searchInput.value = category.charAt(0).toUpperCase() + category.slice(1);
            window.scrollTo({
                top: document.querySelector('.search-container').offsetTop - 100,
                behavior: 'smooth'
            });
        });
    });

    // CV Upload functionality
    const cvUpload = document.getElementById('cvUpload');
    const uploadArea = document.getElementById('uploadArea');
    const uploadedFileName = document.getElementById('uploadedFileName');

    cvUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // Check file size (5MB max)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                return;
            }

            // Check file type
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.type)) {
                alert('Please upload a PDF or DOC file');
                return;
            }

            uploadedFileName.innerHTML = `
                <i class="fas fa-file-check"></i>
                <span>${file.name}</span>
                <button onclick="removeCV()" style="background:none; border:none; color:white; cursor:pointer; margin-left:10px;">
                    <i class="fas fa-times"></i>
                </button>
            `;
            uploadedFileName.style.display = 'flex';
            uploadedFileName.style.alignItems = 'center';
            uploadedFileName.style.justifyContent = 'center';
            uploadedFileName.style.gap = '10px';

            // Simulate CV analysis and show personalized recommendations
            setTimeout(() => {
                alert('CV uploaded successfully! Showing personalized job recommendations...');
                updateRecommendations();
            }, 1000);
        }
    });

    // Drag and drop functionality
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
    });

    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
    });

    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        
        const file = e.dataTransfer.files[0];
        if (file) {
            cvUpload.files = e.dataTransfer.files;
            cvUpload.dispatchEvent(new Event('change'));
        }
    });

    // Bookmark functionality
    const bookmarkBtns = document.querySelectorAll('.bookmark-btn');
    
    bookmarkBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.style.color = '#4f46e5';
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.style.color = '';
            }
        });
    });

    // Apply button functionality
    const applyBtns = document.querySelectorAll('.apply-btn');
    
    applyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const jobCard = this.closest('.job-card');
            const jobTitle = jobCard.querySelector('h3').textContent;
            const companyName = jobCard.querySelector('.company-name').textContent;
            
            if (confirm(`Apply for ${jobTitle} at ${companyName}?`)) {
                alert('Application submitted successfully!');
                // In a real application, this would submit the application
            }
        });
    });

    // Social login buttons
    const socialBtns = document.querySelectorAll('.social-btn');
    
    socialBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.textContent.trim().split(' ')[2];
            alert(`Redirecting to ${provider} login...`);
            // In a real application, this would redirect to OAuth provider
        });
    });

    // Sign in form
    const signinForm = document.querySelector('.signin-form');
    
    signinForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;

        if (email && password) {
            alert('Sign in successful!');
            signinModal.classList.add('hidden');
            // In a real application, this would authenticate the user
        }
    });
});

// Function to remove uploaded CV
function removeCV() {
    const cvUpload = document.getElementById('cvUpload');
    const uploadedFileName = document.getElementById('uploadedFileName');
    
    cvUpload.value = '';
    uploadedFileName.innerHTML = '';
    uploadedFileName.style.display = 'none';
}

// Function to update recommendations based on CV
function updateRecommendations() {
    const jobsSection = document.getElementById('recommendedJobs');
    const heading = jobsSection.querySelector('h2');
    heading.textContent = 'Recommended for You (Based on Your CV)';
    heading.style.color = '#4f46e5';
    
    // In a real application, this would fetch personalized recommendations from an API
}

// Handle window resize for mobile menu
window.addEventListener('resize', function() {
    const navMenu = document.querySelector('.nav-menu');
    if (window.innerWidth > 768) {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'row';
        navMenu.style.position = 'static';
        navMenu.style.backgroundColor = 'transparent';
        navMenu.style.padding = '0';
        navMenu.style.boxShadow = 'none';
    } else {
        navMenu.style.display = 'none';
    }
});
