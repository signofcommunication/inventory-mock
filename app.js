// app.js - Main application logic
import { Storage } from './utils/storage.js';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    const storage = new Storage();
    let currentUser = null;
    let currentPage = 'dashboard';

    // Check if user is logged in
    const checkLogin = () => {
        currentUser = storage.getUser();
        if (!currentUser) {
            showLoginModal();
        } else {
            // Update user name in header
            if (currentUser.username) {
                const userNameElement = document.getElementById('user-name');
                if (userNameElement) {
                    userNameElement.textContent = currentUser.username.charAt(0).toUpperCase() + currentUser.username.slice(1);
                }
            }
            loadPage('dashboard');
        }
    };

    // Show login modal
    const showLoginModal = () => {
        document.getElementById('login-modal').classList.remove('hidden');
    };

    // Hide login modal
    const hideLoginModal = () => {
        document.getElementById('login-modal').classList.add('hidden');
    };

    // Handle login form
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        if (storage.login(username, password)) {
            currentUser = storage.getUser();
            const userNameElement = document.getElementById('user-name');
            if (userNameElement) {
                userNameElement.textContent = username.charAt(0).toUpperCase() + username.slice(1);
            }
            hideLoginModal();
            loadPage('dashboard');
        } else {
            alert('❌ Username atau password salah');
            document.getElementById('username').value = '';
            document.getElementById('password').value = '';
        }
    });

    // Sidebar toggle for mobile
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('-translate-x-full');
    });

    // Update active sidebar link
    const updateActiveSidebarLink = (page) => {
        document.querySelectorAll('.sidebar-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === page) {
                link.classList.add('active');
            }
        });
    };

    // Sidebar links
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            loadPage(page);
        });
    });

    // Logout
    document.getElementById('logout-link').addEventListener('click', () => {
        if (confirm('Apakah Anda yakin ingin logout?')) {
            storage.logout();
            currentUser = null;
            currentPage = 'dashboard';
            document.getElementById('login-form').reset();
            showLoginModal();
        }
    });

    // Load page content
    const loadPage = async (page) => {
        const content = document.getElementById('content');
        try {
            // Close mobile sidebar after navigation
            const sidebar = document.getElementById('sidebar');
            if (sidebar.classList.contains('-translate-x-full') === false) {
                if (window.innerWidth < 768) {
                    sidebar.classList.add('-translate-x-full');
                }
            }

            const module = await import(`./pages/${page}.js`);
            content.innerHTML = module.render(storage);
            if (module.init) {
                module.init(storage);
            }

            currentPage = page;
            updateActiveSidebarLink(page);
        } catch (error) {
            console.error('Error loading page:', error);
            content.innerHTML = `
                <div class="card p-8 rounded-xl text-center">
                    <i class="fas fa-exclamation-triangle text-4xl text-red-400 mb-4"></i>
                    <p class="text-gray-300">Halaman tidak ditemukan</p>
                </div>
            `;
        }
    };

    checkLogin();
});
