// Single DOMContentLoaded event - everything in one place!
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname;

    // ===== PAGE 1: Create Account =====
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            if (password.length < 8) {
                alert('Password must be at least 8 characters long');
                return;
            }

            // Save email to localStorage for next pages
            const email = document.getElementById('email').value;
            localStorage.setItem('userEmail', email);

            // Redirect to verification page
            window.location.href = 'page2-verify.html';
        });
    }

    // ===== PAGE 2: Verify Email (OTP) =====
    const otpInputs = document.querySelectorAll('.otp-input');
    if (otpInputs.length) {
        otpInputs.forEach((input, index) => {
            input.addEventListener('input', function() {
                if (this.value.length === 1 && index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            });

            input.addEventListener('keydown', function(e) {
                if (e.key === 'Backspace' && !this.value && index > 0) {
                    otpInputs[index - 1].focus();
                }
            });
        });
    }

    // Timer for resend code
    const timerSpan = document.getElementById('timer');
    if (timerSpan) {
        let timeLeft = 10;
        const timer = setInterval(() => {
            timeLeft--;
            timerSpan.textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                const resendBtn = document.getElementById('resendBtn');
                if (resendBtn) {
                    resendBtn.disabled = false;
                    resendBtn.textContent = 'Resend code';
                }
            }
        }, 1000);
    }

    // ===== PAGE 3: Profile/About You =====
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = 'page4-workspace.html';
        });
    }

    // ===== PAGE 4: Workspace Setup =====
    const workspaceCards = document.querySelectorAll('.workspace-card');
    if (workspaceCards.length) {
        workspaceCards.forEach(card => {
            card.addEventListener('click', function() {
                workspaceCards.forEach(c => c.classList.remove('selected'));
                this.classList.add('selected');
            });
        });
    }

    const workspaceForm = document.getElementById('workspaceForm');
    if (workspaceForm) {
        workspaceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = 'page5-invite.html';
        });
    }

    // ===== PAGE 5: Invite Teammates =====
    const inviteForm = document.getElementById('inviteForm');
    if (inviteForm) {
        inviteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = 'page6-goals.html';
        });
    }

    // ===== PAGE 6: Goals/Use Case =====
    const goalsForm = document.getElementById('goalsForm');
    if (goalsForm) {
        goalsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = 'page7-dashboard.html';
        });
    }

    // Goal options selection
    const goalOptions = document.querySelectorAll('.goal-option input');
    if (goalOptions.length) {
        goalOptions.forEach(option => {
            option.addEventListener('change', function() {
                // Optional: track selections
                console.log('Selected:', this.value);
            });
        });
    }

    // ===== PAGE 7: Dashboard (charts will initialize here) =====
    if (currentPage.includes('page7-dashboard.html') || currentPage.includes('dashboard')) {
        initDashboardCharts();
    }

    // ===== Navigation Buttons (Back/Next) =====
    const nextButton = document.querySelector('.next-button');
    if (nextButton) {
        nextButton.addEventListener('click', function() {
            const page = window.location.pathname.split('/').pop();

            const nextPages = {
                'page2-verify.html': 'page3-profile.html',
                'page3-profile.html': 'page4-workspace.html',
                'page4-workspace.html': 'page5-invite.html',
                'page5-invite.html': 'page6-goals.html',
                'page6-goals.html': 'page7-dashboard.html'
            };

            if (nextPages[page]) {
                window.location.href = nextPages[page];
            }
        });
    }

    const backButton = document.querySelector('.back-button');
    if (backButton) {
        backButton.addEventListener('click', function() {
            window.history.back();
        });
    }

    // ===== Skip for later buttons =====
    const skipButtons = document.querySelectorAll('.skip-button');
    skipButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Skip goes to next page
            const page = window.location.pathname.split('/').pop();
            const skipPages = {
                'page5-invite.html': 'page6-goals.html',
                'page6-goals.html': 'page7-dashboard.html'
            };

            if (skipPages[page]) {
                window.location.href = skipPages[page];
            }
        });
    });

    // ===== Google Sign-in Button =====
    const googleBtn = document.querySelector('.google-button');
    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            alert('Google sign-in would integrate here');
            // In production, you'd redirect to Google OAuth
        });
    }

    // ===== Update Step Indicator =====
    updateStepIndicator(currentPage);
});

// ===== Helper Functions =====

function updateStepIndicator(currentPage) {
    const steps = document.querySelectorAll('.step-item');
    if (!steps.length) return;

    const pageToStep = {
        'index.html': 1,
        'page2-verify.html': 1,
        'page3-profile.html': 2,
        'page4-workspace.html': 3,
        'page5-invite.html': 3,
        'page6-goals.html': 4,
        'page7-dashboard.html': 4
    };

    const filename = currentPage.split('/').pop();
    const currentStep = pageToStep[filename] || 1;

    steps.forEach((step, index) => {
        const stepNumber = index + 1;
        step.classList.remove('active', 'completed');

        if (stepNumber < currentStep) {
            step.classList.add('completed');
        } else if (stepNumber === currentStep) {
            step.classList.add('active');
        }
    });
}

// ===== Dashboard Charts =====
function initDashboardCharts() {
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart')?.getContext('2d');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['01 Jan', '04 Jan', '07 Jan', '10 Jan', '13 Jan', '16 Jan', '19 Jan'],
                datasets: [{
                    label: 'Revenue (Naira)',
                    data: [12000, 15000, 18000, 22000, 25000, 28000, 30000],
                    borderColor: '#667eea',
                    tension: 0.4
                }]
            }
        });
    }

    // Signups Chart
    const signupsCtx = document.getElementById('signupsChart')?.getContext('2d');
    if (signupsCtx) {
        new Chart(signupsCtx, {
            type: 'bar',
            data: {
                labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Number of Signups',
                    data: [100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750],
                    backgroundColor: '#667eea'
                }]
            }
        });
    }
}