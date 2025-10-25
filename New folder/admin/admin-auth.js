// Admin Authentication System

// Demo admin credentials (in production, this would be handled by backend)
const ADMIN_CREDENTIALS = {
    email: 'admin@jobsplore.com',
    password: 'admin123'
};

// Check if user is already logged in
function checkAuth() {
    const adminToken = localStorage.getItem('adminToken');
    const adminUser = localStorage.getItem('adminUser');
    
    if (adminToken && adminUser) {
        return JSON.parse(adminUser);
    }
    return null;
}

// Redirect to login if not authenticated
function requireAuth() {
    const user = checkAuth();
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return user;
}

// Logout function
function logout() {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    window.location.href = 'login.html';
}

// Login page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Only run on login page
    const loginForm = document.getElementById('adminLoginForm');
    if (!loginForm) return;

    // Check if already logged in
    const user = checkAuth();
    if (user) {
        window.location.href = 'dashboard.html';
        return;
    }

    // Toggle password visibility
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('adminPassword');
    
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        
        const icon = this.querySelector('i');
        if (type === 'password') {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        } else {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    });

    // Handle login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('adminEmail').value.trim();
        const password = document.getElementById('adminPassword').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        const errorDiv = document.getElementById('loginError');
        const errorMessage = document.getElementById('errorMessage');

        // Hide previous errors
        errorDiv.classList.add('hidden');

        // Validate credentials
        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            // Generate a simple token (in production, this would come from backend)
            const token = 'admin_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            
            // Store admin session
            const adminUser = {
                email: email,
                name: 'Admin User',
                role: 'admin',
                loginTime: new Date().toISOString()
            };

            localStorage.setItem('adminToken', token);
            localStorage.setItem('adminUser', JSON.stringify(adminUser));

            // Log the login attempt
            logActivity('Admin Login', `${email} logged in successfully`);

            // Show success message
            showSuccessMessage('Login successful! Redirecting...');

            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            // Show error message
            errorMessage.textContent = 'Invalid email or password. Please try again.';
            errorDiv.classList.remove('hidden');

            // Log failed attempt
            logActivity('Failed Login Attempt', `Failed login attempt for ${email}`);

            // Shake animation
            loginForm.style.animation = 'shake 0.5s';
            setTimeout(() => {
                loginForm.style.animation = '';
            }, 500);
        }
    });
});

// Helper function to show success message
function showSuccessMessage(message) {
    const errorDiv = document.getElementById('loginError');
    const errorMessage = document.getElementById('errorMessage');
    
    errorDiv.classList.remove('alert-error');
    errorDiv.classList.add('alert-success');
    errorDiv.style.backgroundColor = '#d1fae5';
    errorDiv.style.color = '#065f46';
    errorDiv.style.borderColor = '#a7f3d0';
    
    errorMessage.textContent = message;
    errorDiv.classList.remove('hidden');
}

// Log activity (stored in localStorage for demo purposes)
function logActivity(action, description) {
    const activities = JSON.parse(localStorage.getItem('adminActivities') || '[]');
    
    activities.unshift({
        id: Date.now(),
        action: action,
        description: description,
        timestamp: new Date().toISOString(),
        user: 'Admin'
    });

    // Keep only last 50 activities
    if (activities.length > 50) {
        activities.pop();
    }

    localStorage.setItem('adminActivities', JSON.stringify(activities));
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
