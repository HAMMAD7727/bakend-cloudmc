// CloudMC Store Data Management
// This file contains the default data structure and functions for managing store data

const CloudMCData = {
    // Default store data
    defaultData: {
        featuredPackages: [
            {
                id: 1,
                name: "Legend Starter Pack",
                price: 450,
                originalPrice: 550,
                discount: 20,
                description: "Get started with our best value package including Legend rank and bonus coins!",
                color: "blue"
            },
            {
                id: 2,
                name: "Coin Booster Pack",
                price: 425,
                originalPrice: 500,
                discount: 15,
                description: "Get a head start with 5000 coins at a discounted price!",
                color: "purple"
            }
        ],
        ranks: [
            {
                id: 1,
                name: "Warrior",
                price: 30,
                bonusCoins: 0,
                perks: [
                    "✓ Basic server perks",
                    "✓ Access to /kit warrior",
                    "✓ Colored chat"
                ],
                color: "green"
            },
            {
                id: 2,
                name: "Champion",
                price: 70,
                bonusCoins: 0,
                perks: [
                    "✓ All Warrior perks",
                    "✓ Access to /kit champion",
                    "✓ Custom nick color",
                    "✓ 2 home locations"
                ],
                color: "blue"
            },
            {
                id: 3,
                name: "Titan",
                price: 180,
                bonusCoins: 0,
                perks: [
                    "✓ All Champion perks",
                    "✓ Access to /kit titan",
                    "✓ Custom join messages",
                    "✓ 5 home locations",
                    "✓ Access to /fly"
                ],
                color: "purple"
            },
            {
                id: 4,
                name: "King",
                price: 350,
                bonusCoins: 1000,
                perks: [
                    "✓ All Titan perks",
                    "✓ Access to /kit king",
                    "✓ Custom particle effects",
                    "✓ 10 home locations",
                    "✓ Priority server access"
                ],
                color: "yellow"
            },
            {
                id: 5,
                name: "Legend",
                price: 450,
                bonusCoins: 2500,
                perks: [
                    "✓ All King perks",
                    "✓ Access to /kit legend",
                    "✓ Custom armor trails",
                    "✓ Unlimited home locations",
                    "✓ Access to beta features",
                    "✓ Monthly bonus rewards"
                ],
                color: "red",
                isBestValue: true
            }
        ],
        coinPackages: [
            {
                id: 1,
                name: "Starter Pack",
                coins: 500,
                price: 50,
                description: "Perfect for beginners!",
                color: "yellow"
            },
            {
                id: 2,
                name: "Value Pack",
                coins: 1200,
                price: 100,
                description: "20% bonus coins included!",
                color: "blue",
                isMostPopular: true
            },
            {
                id: 3,
                name: "Premium Pack",
                coins: 2500,
                price: 200,
                description: "25% bonus coins included!",
                color: "purple"
            },
            {
                id: 4,
                name: "Elite Pack",
                coins: 5000,
                price: 400,
                description: "25% bonus coins + exclusive pet!",
                color: "red"
            }
        ],
        discounts: [
            {
                id: 1,
                name: "Weekend Special",
                discount: 30,
                description: "All ranks get 30% discount this weekend only!",
                validUntil: "Sunday 11:59 PM",
                color: "red"
            },
            {
                id: 2,
                name: "New Player Bonus",
                discount: 50,
                description: "First-time buyers get 50% off Warrior rank!",
                validUntil: "One-time offer per account",
                color: "green"
            },
            {
                id: 3,
                name: "Bulk Purchase",
                discount: 25,
                description: "Buy 3 or more coin packages and save 25%!",
                validUntil: "Minimum 3 packages required",
                color: "purple"
            }
        ],
        rewards: {
            dailyLoginEnabled: false,
            dailyLoginCoins: 0,
            kothCoins: 500
        },
        news: [
            {
                id: 101,
                title: "Welcome to CloudMC",
                body: "We are launching new features soon. Stay tuned!",
                date: new Date().toISOString()
            }
        ],
        staff: {
            ownerName: "jassi",
            ownerPhoto: "assets/jassi.webp",
            leadDevName: "hammad",
            leadDevPhoto: "assets/hammad.webp"
        },
        settings: {
            coinConversionRate: 100, // 100 coins = 10 rupees
            discordId: "CloudMC#1234",
            storeName: "CloudMC Store"
        }
    },

    // Load data from localStorage or return default
    loadData() {
        const savedData = localStorage.getItem('cloudmcStoreData');
        if (savedData) {
            try {
                return JSON.parse(savedData);
            } catch (e) {
                console.error('Error parsing saved data:', e);
                return this.defaultData;
            }
        }
        return this.defaultData;
    },

    // Save data to localStorage
    saveData(data) {
        try {
            localStorage.setItem('cloudmcStoreData', JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Error saving data:', e);
            return false;
        }
    },

    // Get current data
    getData() {
        return this.loadData();
    },

    // Update specific section
    updateSection(section, data) {
        const currentData = this.loadData();
        currentData[section] = data;
        return this.saveData(currentData);
    },

    // Add new item to section
    addItem(section, item) {
        const currentData = this.loadData();
        if (!currentData[section]) {
            currentData[section] = [];
        }
        item.id = Date.now(); // Simple ID generation
        currentData[section].push(item);
        return this.saveData(currentData);
    },

    // Remove item from section
    removeItem(section, itemId) {
        const currentData = this.loadData();
        if (currentData[section]) {
            currentData[section] = currentData[section].filter(item => item.id !== itemId);
            return this.saveData(currentData);
        }
        return false;
    },

    // Reset to default data
    resetData() {
        return this.saveData(this.defaultData);
    }
};

// Make CloudMCData available globally
window.CloudMCData = CloudMCData;
