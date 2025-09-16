// Function to generate a random ticket number
function generateTicketNumber() {
    const prefix = 'CMC';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}-${timestamp}-${random}`;
}

// Function to copy text to clipboard
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Failed to copy text: ', err);
        return false;
    }
}

// Initialize ticket number on buy page
function initBuyPage() {
    const ticketNumberElement = document.getElementById('ticketNumber');
    const discordIdElement = document.getElementById('discordId');

    if (ticketNumberElement) {
        const ticketNumber = generateTicketNumber();
        ticketNumberElement.textContent = ticketNumber;
        ticketNumberElement.addEventListener('click', async () => {
            if (await copyToClipboard(ticketNumber)) {
                ticketNumberElement.textContent = 'Copied!';
                setTimeout(() => {
                    ticketNumberElement.textContent = ticketNumber;
                }, 1000);
            }
        });
    }

    if (discordIdElement) {
        discordIdElement.addEventListener('click', async () => {
            if (await copyToClipboard(discordIdElement.textContent)) {
                const originalText = discordIdElement.textContent;
                discordIdElement.textContent = 'Copied!';
                setTimeout(() => {
                    discordIdElement.textContent = originalText;
                }, 1000);
            }
        });
    }
}

// Handle admin panel functionality
function initAdminPanel() {
    // Load saved data
    loadAdminData();

    // Save button functionality
    const saveButton = document.getElementById('saveChanges');
    if (saveButton) {
        saveButton.addEventListener('click', () => {
            saveAdminData();
            alert('Changes saved successfully!');
        });
    }

    // Add package functionality
    const addPackageButton = document.getElementById('addPackage');
    if (addPackageButton) {
        addPackageButton.addEventListener('click', () => {
            addNewPackage();
        });
    }

    // News add button
    const addNewsButton = document.getElementById('addNews');
    if (addNewsButton) {
        addNewsButton.addEventListener('click', () => {
            addNewsItem();
        });
    }

    // Add event listeners for remove buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-package')) {
            const packageItem = e.target.closest('.package-item');
            const packageId = packageItem.dataset.packageId;
            if (packageId) {
                CloudMCData.removeItem('featuredPackages', parseInt(packageId));
            }
            packageItem.remove();
        }
    });

    // Auto-save on input change
    document.addEventListener('input', (e) => {
        if (e.target.classList.contains('admin-input')) {
            saveAdminData();
        }
    });
}

// Add new package function
function addNewPackage() {
    const container = document.getElementById('featuredPackages');
    const newPackage = document.createElement('div');
    newPackage.className = 'bg-gray-700 p-4 rounded-lg package-item';
    newPackage.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <input type="text" class="bg-gray-800 text-white px-4 py-2 rounded admin-input" placeholder="Package Name">
            <input type="number" class="bg-gray-800 text-white px-4 py-2 rounded admin-input" placeholder="Price (₹)">
            <input type="number" class="bg-gray-800 text-white px-4 py-2 rounded admin-input" placeholder="Discount %">
            <button class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 remove-package">Remove</button>
        </div>
        <textarea class="bg-gray-800 text-white px-4 py-2 rounded w-full mb-2 admin-input" rows="2" placeholder="Package Description"></textarea>
    `;
    const addPackageBtn = document.getElementById('addPackage');
    container.insertBefore(newPackage, addPackageBtn);
}

// News helpers
function renderNewsList(items) {
    const list = document.getElementById('newsList');
    if (!list) return;
    list.innerHTML = '';
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'bg-gray-700 p-4 rounded-lg';
        div.dataset.newsId = item.id;
        div.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-6 gap-4">
                <input type="text" class="bg-gray-800 text-white px-4 py-2 rounded admin-input md:col-span-2" value="${item.title}" placeholder="Title">
                <input type="text" class="bg-gray-800 text-white px-4 py-2 rounded admin-input md:col-span-2" value="${item.date}" placeholder="ISO Date">
                <button class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 remove-news md:col-span-1">Remove</button>
            </div>
            <textarea class="bg-gray-800 text-white px-4 py-2 rounded w-full mt-3 admin-input" rows="3" placeholder="Body">${item.body}</textarea>
        `;
        list.appendChild(div);
    });
}

function addNewsItem() {
    const data = CloudMCData.getData();
    const newItem = {
        id: Date.now(),
        title: 'New Announcement',
        body: 'Write details here...',
        date: new Date().toISOString()
    };
    const updated = [...(data.news || []), newItem];
    CloudMCData.updateSection('news', updated);
    renderNewsList(updated);
}

// Save admin data to localStorage
function saveAdminData() {
    const packages = [];
    
    // Save packages
    document.querySelectorAll('.package-item').forEach(item => {
        const inputs = item.querySelectorAll('.admin-input');
        if (inputs.length >= 4 && inputs[0].value.trim()) {
            packages.push({
                name: inputs[0].value,
                price: parseInt(inputs[1].value) || 0,
                discount: parseInt(inputs[2].value) || 0,
                description: inputs[3].value
            });
        }
    });

    // Update the data
    CloudMCData.updateSection('featuredPackages', packages);

    // Rewards
    const dailyLoginEnabled = document.getElementById('dailyLoginEnabled');
    const dailyLoginCoins = document.getElementById('dailyLoginCoins');
    const kothCoins = document.getElementById('kothCoins');
    if (dailyLoginEnabled && dailyLoginCoins && kothCoins) {
        CloudMCData.updateSection('rewards', {
            dailyLoginEnabled: dailyLoginEnabled.checked,
            dailyLoginCoins: parseInt(dailyLoginCoins.value) || 0,
            kothCoins: parseInt(kothCoins.value) || 0,
        });
    }

    // News save from DOM
    const newsItems = [];
    document.querySelectorAll('#newsList > div').forEach(block => {
        const [titleInput, dateInput] = block.querySelectorAll('input');
        const bodyText = block.querySelector('textarea');
        const id = parseInt(block.dataset.newsId) || Date.now();
        newsItems.push({ id, title: titleInput.value, body: bodyText.value, date: dateInput.value });
    });
    if (newsItems.length) CloudMCData.updateSection('news', newsItems);

    // Staff
    const ownerName = document.getElementById('ownerName');
    const ownerPhoto = document.getElementById('ownerPhoto');
    const leadDevName = document.getElementById('leadDevName');
    const leadDevPhoto = document.getElementById('leadDevPhoto');
    if (ownerName && ownerPhoto && leadDevName && leadDevPhoto) {
        CloudMCData.updateSection('staff', {
            ownerName: ownerName.value,
            ownerPhoto: ownerPhoto.value,
            leadDevName: leadDevName.value,
            leadDevPhoto: leadDevPhoto.value,
        });
    }

    // Settings
    const storeName = document.getElementById('storeName');
    const discordIdSetting = document.getElementById('discordIdSetting');
    if (storeName && discordIdSetting) {
        const settings = CloudMCData.getData().settings || {};
        settings.storeName = storeName.value || settings.storeName;
        settings.discordId = discordIdSetting.value || settings.discordId;
        CloudMCData.updateSection('settings', settings);
    }
}

// Load admin data from localStorage
function loadAdminData() {
    const data = CloudMCData.getData();
    
    // Load featured packages
    const packagesContainer = document.getElementById('featuredPackages');
    if (packagesContainer && data.featuredPackages) {
        // Clear existing packages except the add button
        const existingPackages = packagesContainer.querySelectorAll('.package-item');
        existingPackages.forEach(pkg => pkg.remove());
        
        // Add saved packages
        data.featuredPackages.forEach(pkg => {
            const packageDiv = document.createElement('div');
            packageDiv.className = 'bg-gray-700 p-4 rounded-lg package-item';
            packageDiv.dataset.packageId = pkg.id;
            packageDiv.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <input type="text" class="bg-gray-800 text-white px-4 py-2 rounded admin-input" value="${pkg.name}" placeholder="Package Name">
                    <input type="number" class="bg-gray-800 text-white px-4 py-2 rounded admin-input" value="${pkg.price}" placeholder="Price (₹)">
                    <input type="number" class="bg-gray-800 text-white px-4 py-2 rounded admin-input" value="${pkg.discount}" placeholder="Discount %">
                    <button class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 remove-package">Remove</button>
                </div>
                <textarea class="bg-gray-800 text-white px-4 py-2 rounded w-full mb-2 admin-input" rows="2" placeholder="Package Description">${pkg.description}</textarea>
            `;
            packagesContainer.insertBefore(packageDiv, addPackageButton);
        });
    }

    // Rewards
    const dailyLoginEnabled = document.getElementById('dailyLoginEnabled');
    const dailyLoginCoins = document.getElementById('dailyLoginCoins');
    const kothCoins = document.getElementById('kothCoins');
    if (dailyLoginEnabled && dailyLoginCoins && kothCoins && data.rewards) {
        dailyLoginEnabled.checked = !!data.rewards.dailyLoginEnabled;
        dailyLoginCoins.value = data.rewards.dailyLoginCoins || 0;
        kothCoins.value = data.rewards.kothCoins || 0;
    }

    // News
    if (data.news) {
        renderNewsList(data.news);
    }

    // Staff
    if (data.staff) {
        const ownerName = document.getElementById('ownerName');
        const ownerPhoto = document.getElementById('ownerPhoto');
        const leadDevName = document.getElementById('leadDevName');
        const leadDevPhoto = document.getElementById('leadDevPhoto');
        if (ownerName) ownerName.value = data.staff.ownerName || '';
        if (ownerPhoto) ownerPhoto.value = data.staff.ownerPhoto || '';
        if (leadDevName) leadDevName.value = data.staff.leadDevName || '';
        if (leadDevPhoto) leadDevPhoto.value = data.staff.leadDevPhoto || '';
    }

    // Settings
    if (data.settings) {
        const storeName = document.getElementById('storeName');
        const discordIdSetting = document.getElementById('discordIdSetting');
        if (storeName) storeName.value = data.settings.storeName || '';
        if (discordIdSetting) discordIdSetting.value = data.settings.discordId || '';
    }
}

// Remove news item handler
document.addEventListener('click', (e) => {
    if (e.target.classList && e.target.classList.contains('remove-news')) {
        const block = e.target.closest('[data-news-id]');
        if (!block) return;
        const id = parseInt(block.dataset.newsId);
        const data = CloudMCData.getData();
        const updated = (data.news || []).filter(n => n.id !== id);
        CloudMCData.updateSection('news', updated);
        block.remove();
    }
});

// Initialize mobile menu functionality
function initMobileMenu() {
    const nav = document.querySelector('nav');
    if (window.innerWidth < 768 && nav) {
        nav.classList.add('hidden');
        
        // Create mobile menu button
        const menuButton = document.createElement('button');
        menuButton.className = 'mobile-menu-btn';
        menuButton.innerHTML = `
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
        `;
        
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'mobile-overlay';
        
        document.body.appendChild(menuButton);
        document.body.appendChild(overlay);
        
        menuButton.addEventListener('click', () => {
            nav.classList.toggle('hidden');
            overlay.classList.toggle('active');
        });
        
        overlay.addEventListener('click', () => {
            nav.classList.add('hidden');
            overlay.classList.remove('active');
        });
        
        // Close menu when clicking on nav links
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.add('hidden');
                overlay.classList.remove('active');
            });
        });
    }
}

// Initialize instruction modal functionality
function initInstructionModal() {
    const modal = document.getElementById('instructionModal');
    const closeModal = document.getElementById('closeModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalTicketNumber = document.getElementById('modalTicketNumber');
    const modalDiscordId = document.getElementById('modalDiscordId');
    const buyNowButtons = document.querySelectorAll('.buy-now-btn');

    if (!modal) return;

    // Generate ticket number for modal
    function generateModalTicketNumber() {
        const prefix = 'CMC';
        const timestamp = Date.now().toString().slice(-6);
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `${prefix}-${timestamp}-${random}`;
    }

    // Show modal
    function showModal(packageName) {
        if (modalTicketNumber) {
            const ticketNumber = generateModalTicketNumber();
            modalTicketNumber.textContent = ticketNumber;
            
            // Add click to copy functionality
            modalTicketNumber.addEventListener('click', async () => {
                if (await copyToClipboard(ticketNumber)) {
                    const originalText = modalTicketNumber.textContent;
                    modalTicketNumber.textContent = 'Copied!';
                    modalTicketNumber.classList.add('copied');
                    setTimeout(() => {
                        modalTicketNumber.textContent = originalText;
                        modalTicketNumber.classList.remove('copied');
                    }, 1000);
                }
            });
        }

        if (modalDiscordId) {
            modalDiscordId.addEventListener('click', async () => {
                if (await copyToClipboard(modalDiscordId.textContent)) {
                    const originalText = modalDiscordId.textContent;
                    modalDiscordId.textContent = 'Copied!';
                    modalDiscordId.classList.add('copied');
                    setTimeout(() => {
                        modalDiscordId.textContent = originalText;
                        modalDiscordId.classList.remove('copied');
                    }, 1000);
                }
            });
        }

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    // Hide modal
    function hideModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }

    // Add event listeners to buy now buttons
    buyNowButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const packageName = button.getAttribute('data-package') || 'Selected Package';
            showModal(packageName);
        });
    });

    // Add event listeners to close modal
    if (closeModal) {
        closeModal.addEventListener('click', hideModal);
    }
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', hideModal);
    }

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            hideModal();
        }
    });
}

// Initialize page based on current URL
function initPage() {
    const currentPath = window.location.pathname;

    // Initialize mobile menu for all pages
    initMobileMenu();

    // Initialize instruction modal for all pages
    initInstructionModal();

    // Page-specific initialization
    if (currentPath.includes('buy.html')) {
        initBuyPage();
    } else if (currentPath.includes('admin.html')) {
        initAdminPanel();
    }

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const element = document.querySelector(this.getAttribute('href'));
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initPage);

// Handle responsive design
window.addEventListener('resize', () => {
    const nav = document.querySelector('nav');
    if (nav) {
        if (window.innerWidth >= 768) {
            nav.classList.remove('hidden');
        } else {
            nav.classList.add('hidden');
        }
    }
});