function toggleMainMenu() {
    const courseSidebar = document.getElementById('courseSidebar');
    const mainSidebar = document.getElementById('mainSidebar');
    
    // Close other sidebar if it's open
    if (courseSidebar.classList.contains('open')) {
        courseSidebar.classList.remove('open');
    }

    // Close menus if open
    document.getElementById('profileMenu').classList.remove('show');
    document.getElementById('aboutMenu').classList.remove('show');

    // Toggle main sidebar
    mainSidebar.classList.toggle('open');
}

function openCourseResources() {
    const courseSidebar = document.getElementById('courseSidebar');
    const mainSidebar = document.getElementById('mainSidebar');

    // Close other sidebar if it's open
    if (mainSidebar.classList.contains('open')) {
        mainSidebar.classList.remove('open');
    }

    // Close menus if open
    document.getElementById('profileMenu').classList.remove('show');
    document.getElementById('aboutMenu').classList.remove('show');

    // Open course resources sidebar
    courseSidebar.classList.toggle('open');
}

function closeSidebar(sidebarId) {
    const sidebar = document.getElementById(sidebarId);
    sidebar.classList.remove('open');
}

function toggleProfileMenu(event) {
    event.stopPropagation();
    const profileMenu = document.getElementById('profileMenu');
    profileMenu.classList.toggle('show');
    
    // Close other elements when profile menu is opened
    document.getElementById('courseSidebar').classList.remove('open');
    document.getElementById('mainSidebar').classList.remove('open');
    document.getElementById('aboutMenu').classList.remove('show');
}

function toggleAboutMenu(event) {
    event.stopPropagation();
    const aboutMenu = document.getElementById('aboutMenu');
    aboutMenu.classList.toggle('show');
    
    // Close other elements when about menu is opened
    document.getElementById('courseSidebar').classList.remove('open');
    document.getElementById('mainSidebar').classList.remove('open');
    document.getElementById('profileMenu').classList.remove('show');
}

// Close menus when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.profile-dropdown')) {
        document.getElementById('profileMenu').classList.remove('show');
    }
    if (!event.target.closest('.about-dropdown')) {
        document.getElementById('aboutMenu').classList.remove('show');
    }
});

// Handle logout button click
document.querySelector('.logout-btn').addEventListener('click', function(e) {
    e.preventDefault();
    if (confirm('Are you sure you want to logout?')) {
        alert('Logging out...');
        // Add actual logout logic here
    }
});