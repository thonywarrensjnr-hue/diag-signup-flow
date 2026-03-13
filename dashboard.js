// dashboard.js - Handles all dashboard charts and functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all charts
    initRevenueChart();
    initSignupsChart();

    // Add any dashboard-specific interactions
    setupDashboardInteractions();
});

// ===== Revenue Over Time Chart (Line Chart) =====
function initRevenueChart() {
    const revenueCtx = document.getElementById('revenueChart');
    if (!revenueCtx) return;

    new Chart(revenueCtx, {
        type: 'line',
        data: {
            labels: ['01 Jan', '04 Jan', '07 Jan', '10 Jan', '13 Jan', '16 Jan', '19 Jan'],
            datasets: [{
                label: 'Revenue (₦)',
                data: [12000, 15000, 18000, 22000, 25000, 28000, 30000],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                pointBackgroundColor: '#667eea',
                pointBorderColor: 'white',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `₦${context.parsed.y.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#e0e0e0'
                    },
                    ticks: {
                        callback: function(value) {
                            return '₦' + value.toLocaleString();
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ===== Number of Signups Chart (Bar Chart) =====
function initSignupsChart() {
    const signupsCtx = document.getElementById('signupsChart');
    if (!signupsCtx) return;

    new Chart(signupsCtx, {
        type: 'bar',
        data: {
            labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Signups',
                data: [100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750],
                backgroundColor: '#667eea',
                borderRadius: 6,
                barPercentage: 0.7,
                categoryPercentage: 0.8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.parsed.y} signups`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#e0e0e0'
                    },
                    ticks: {
                        stepSize: 100
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ===== Dashboard Interactions =====
function setupDashboardInteractions() {
    // Sidebar navigation active state
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));

            // Add active class to clicked link
            this.parentElement.classList.add('active');

            // Here you would load different content based on navigation
            const page = this.textContent.trim().toLowerCase();
            console.log(`Navigating to ${page} page`);
        });
    });

    // Table row interactions
    const tableRows = document.querySelectorAll('.signups-table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('click', function() {
            // Optional: show user details on click
            const userName = this.cells[0].textContent;
            console.log(`Clicked on user: ${userName}`);
        });

        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f8fafc';
            this.style.cursor = 'pointer';
        });

        row.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
    });

    // Stat cards hover effect
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
            this.style.transition = 'all 0.3s ease';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
        });
    });

    // Chart cards hover effect
    const chartCards = document.querySelectorAll('.chart-card');
    chartCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
        });
    });

    // Status badges styling
    const statusBadges = document.querySelectorAll('.status');
    statusBadges.forEach(badge => {
        const status = badge.textContent.toLowerCase();

        // Add appropriate icon based on status
        if (status.includes('active')) {
            badge.innerHTML = '● Active';
        } else if (status.includes('trial')) {
            badge.innerHTML = '⚠ Trial expire';
        } else if (status.includes('inactive')) {
            badge.innerHTML = '○ In-active';
        }
    });

    // Refresh data button (if you add one)
    const refreshBtn = document.getElementById('refreshData');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            this.disabled = true;
            this.textContent = 'Refreshing...';

            // Simulate data refresh
            setTimeout(() => {
                updateDashboardData();
                this.disabled = false;
                this.textContent = 'Refresh Data';
            }, 1500);
        });
    }
}

// ===== Update Dashboard Data (Simulated) =====
function updateDashboardData() {
    console.log('Refreshing dashboard data...');

    // Update stat numbers with animation
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        const currentValue = stat.textContent;
        const numericValue = parseFloat(currentValue.replace(/[^0-9.-]+/g, ''));

        if (!isNaN(numericValue)) {
            // Add a small random change
            const change = (Math.random() * 10 - 5).toFixed(1);
            stat.innerHTML = formatNumber(numericValue + parseFloat(change));

            // Update the percentage change
            const changeElement = stat.parentElement.querySelector('.stat-change');
            if (changeElement) {
                const currentChange = parseFloat(changeElement.textContent);
                const newChange = (currentChange + (Math.random() * 2 - 1)).toFixed(1);
                changeElement.textContent = (newChange > 0 ? '+' : '') + newChange + '%';
                changeElement.className = 'stat-change ' + (newChange > 0 ? 'positive' : 'negative');
            }
        }
    });
}

// ===== Helper: Format Numbers =====
function formatNumber(num) {
    if (num >= 1000) {
        return '₦' + (num / 1000).toFixed(1) + 'k';
    }
    return '₦' + num.toFixed(2);
}

// ===== Export Data (Optional) =====
function exportTableToCSV() {
    const table = document.querySelector('.signups-table');
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    const csvData = [];

    rows.forEach(row => {
        const rowData = [];
        const cols = row.querySelectorAll('td, th');
        cols.forEach(col => {
            rowData.push('"' + col.textContent.trim() + '"');
        });
        csvData.push(rowData.join(','));
    });

    const csvContent = csvData.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'signups_data.csv';
    a.click();
}

// ===== Add export button if needed =====
function addExportButton() {
    const tableCard = document.querySelector('.table-card');
    if (!tableCard) return;

    const header = tableCard.querySelector('h3');
    const exportBtn = document.createElement('button');
    exportBtn.textContent = 'Export CSV';
    exportBtn.className = 'export-btn';
    exportBtn.style.cssText = `
        float: right;
        padding: 6px 12px;
        background: #667eea;
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-size: 12px;
    `;

    exportBtn.addEventListener('click', exportTableToCSV);

    if (header) {
        header.style.display = 'inline-block';
        header.parentNode.insertBefore(exportBtn, header.nextSibling);
    }
}

// Uncomment if you want export button
// addExportButton();