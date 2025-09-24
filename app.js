// Fintelligence CRM Application with Authentication
class FintelligenceCRM {
    constructor() {
        this.currentEditId = null;
        this.currentType = null;
        
        // Authentication credentials
        this.adminEmail = 'founder@fintelligenceacademy.com';
        this.adminPassword = 'GGAdmin';
        
        // Initialize authentication system
        this.initializeAuthentication();
        
        // Initialize theme system
        this.initializeTheme();
        
        // Initialize data from provided JSON
        this.initializeData();
        
        // Check authentication status on startup
        this.checkAuthenticationStatus();
    }

    initializeAuthentication() {
        // Login form event listeners
        const loginForm = document.getElementById('loginForm');
        const loginThemeToggle = document.getElementById('loginThemeToggle');
        const logoutBtn = document.getElementById('logoutBtn');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        if (loginThemeToggle) {
            loginThemeToggle.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                this.setTheme(newTheme);
            });
        }

        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }
    }

    checkAuthenticationStatus() {
        const isAuthenticated = sessionStorage.getItem('fintelligence_auth') === 'true';
        
        if (isAuthenticated) {
            this.showMainApp();
        } else {
            this.showLoginScreen();
        }
    }

    handleLogin() {
        const emailInput = document.getElementById('loginEmail');
        const passwordInput = document.getElementById('loginPassword');
        const errorDiv = document.getElementById('loginError');

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Clear previous errors
        errorDiv.classList.remove('show');
        errorDiv.textContent = '';

        // Validate credentials
        const emailMatch = email.toLowerCase() === this.adminEmail.toLowerCase();
        const passwordMatch = password === this.adminPassword;

        if (emailMatch && passwordMatch) {
            // Successful login
            sessionStorage.setItem('fintelligence_auth', 'true');
            sessionStorage.setItem('fintelligence_auth_time', Date.now().toString());
            
            this.showMainApp();
            this.initializeEventListeners();
            this.loadDashboard();
            this.loadCustomerTables();
            this.initializeCharts();
            this.initializeDecisionTree();
        } else {
            // Failed login
            let errorMessage = 'Invalid credentials. Please check your email and password.';
            
            if (!emailMatch && !passwordMatch) {
                errorMessage = 'Invalid email and password.';
            } else if (!emailMatch) {
                errorMessage = 'Invalid email address.';
            } else if (!passwordMatch) {
                errorMessage = 'Invalid password.';
            }

            errorDiv.textContent = errorMessage;
            errorDiv.classList.add('show');

            // Clear form
            passwordInput.value = '';
            passwordInput.focus();
        }
    }

    logout() {
        // Clear authentication data
        sessionStorage.removeItem('fintelligence_auth');
        sessionStorage.removeItem('fintelligence_auth_time');
        
        // Show login screen
        this.showLoginScreen();
        
        // Clear form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.reset();
        }
    }

    showLoginScreen() {
        const loginScreen = document.getElementById('loginScreen');
        const appContainer = document.getElementById('app');
        
        if (loginScreen) {
            loginScreen.classList.remove('hidden');
        }
        if (appContainer) {
            appContainer.classList.remove('show');
        }
    }

    showMainApp() {
        const loginScreen = document.getElementById('loginScreen');
        const appContainer = document.getElementById('app');
        
        if (loginScreen) {
            loginScreen.classList.add('hidden');
        }
        if (appContainer) {
            appContainer.classList.add('show');
        }
    }

    initializeTheme() {
        // Get saved theme or default to light
        const savedTheme = sessionStorage.getItem('fintelligence_theme') || 'light';
        this.setTheme(savedTheme);
        
        // Set up theme toggle for main app
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                this.setTheme(newTheme);
            });
        }
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        sessionStorage.setItem('fintelligence_theme', theme);
        
        // Update theme toggle icons
        const themeIcons = document.querySelectorAll('.theme-icon');
        themeIcons.forEach(icon => {
            icon.textContent = theme === 'light' ? '🌙' : '☀️';
        });
        
        // Update charts if they exist and are visible
        setTimeout(() => {
            const dashboardSection = document.getElementById('dashboard');
            if (dashboardSection && dashboardSection.classList.contains('active')) {
                this.updateChartsForTheme();
            }
        }, 100);
    }

    initializeData() {
        // Load data from sessionStorage or use default data
        const defaultData = {
            customers: [
                {
                    id: 1,
                    name: "Arjun Sharma",
                    phone: "+91-9876543210",
                    email: "arjun.sharma@gmail.com",
                    type: "Retail",
                    category: "Investor/Trader",
                    segment: "Online",
                    registrationDate: "2025-01-15",
                    status: "Active",
                    ltv: 45000,
                    subscriptions: ["Professional Certification Course", "Research Library Access"],
                    location: "Mumbai"
                },
                {
                    id: 2,
                    name: "Priya Patel",
                    phone: "+91-9876543211",
                    email: "priya.patel@yahoo.com",
                    type: "Retail",
                    category: "Learner/Practitioner",
                    segment: "Offline",
                    registrationDate: "2025-02-20",
                    status: "Active",
                    ltv: 25000,
                    subscriptions: ["1 Week Crash Course", "Simulator Tools Access"],
                    location: "Delhi"
                },
                {
                    id: 3,
                    name: "Reliance Asset Management",
                    phone: "+91-9876543212",
                    email: "contact@relianceamc.com",
                    type: "Business",
                    category: "AMC",
                    segment: "SaaS",
                    registrationDate: "2025-01-10",
                    status: "Active",
                    ltv: 500000,
                    subscriptions: ["MF Portfolio CRM", "PMS CRM"],
                    location: "Mumbai"
                },
                {
                    id: 4,
                    name: "Kotak Securities",
                    phone: "+91-9876543213",
                    email: "business@kotaksecurities.com",
                    type: "Business",
                    category: "Prop Desk",
                    segment: "PaaS",
                    registrationDate: "2025-03-05",
                    status: "Active",
                    ltv: 750000,
                    subscriptions: ["Trading Platform", "Investment Analytics"],
                    location: "Mumbai"
                },
                {
                    id: 5,
                    name: "Rajesh Kumar",
                    phone: "+91-9876543214",
                    email: "rajesh.kumar@outlook.com",
                    type: "Retail",
                    category: "Investor/Trader",
                    segment: "Online",
                    registrationDate: "2025-02-28",
                    status: "Trial",
                    ltv: 15000,
                    subscriptions: ["Live Weekend Workshop"],
                    location: "Bangalore"
                }
            ],
            transactions: [
                {
                    id: 1,
                    customerId: 1,
                    date: "2025-09-24",
                    amount: 12000,
                    type: "Subscription",
                    description: "Professional Certification Course Renewal",
                    status: "Completed"
                },
                {
                    id: 2,
                    customerId: 2,
                    date: "2025-09-23",
                    amount: 5000,
                    type: "Course",
                    description: "1 Week Crash Course Payment",
                    status: "Completed"
                },
                {
                    id: 3,
                    customerId: 3,
                    date: "2025-09-22",
                    amount: 50000,
                    type: "SaaS",
                    description: "Monthly SaaS License - MF Portfolio CRM",
                    status: "Completed"
                },
                {
                    id: 4,
                    customerId: 4,
                    date: "2025-09-21",
                    amount: 75000,
                    type: "PaaS",
                    description: "Trading Platform Monthly License",
                    status: "Completed"
                },
                {
                    id: 5,
                    customerId: 1,
                    date: "2025-09-20",
                    amount: 2500,
                    type: "Research",
                    description: "Premium Research Report",
                    status: "Completed"
                }
            ],
            analytics: {
                totalRevenue: 1945000,
                totalCustomers: 247,
                monthlyGrowth: 18.5,
                avgLTV: 78500,
                churnRate: 3.2,
                conversionRate: 24.7
            }
        };

        this.data = JSON.parse(sessionStorage.getItem('fintelligence_crm_data')) || defaultData;
        this.saveData();
    }

    saveData() {
        sessionStorage.setItem('fintelligence_crm_data', JSON.stringify(this.data));
    }

    initializeEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchSection(e.target.dataset.tab);
            });
        });

        // Add customer buttons
        const addRetailBtn = document.getElementById('addRetailCustomer');
        const addBusinessBtn = document.getElementById('addBusinessCustomer');

        if (addRetailBtn) {
            addRetailBtn.addEventListener('click', () => {
                this.openCustomerModal('Retail');
            });
        }

        if (addBusinessBtn) {
            addBusinessBtn.addEventListener('click', () => {
                this.openCustomerModal('Business');
            });
        }

        // Modal controls
        const closeModal = document.getElementById('closeModal');
        const cancelModal = document.getElementById('cancelModal');
        const saveCustomer = document.getElementById('saveCustomer');

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                this.closeModal();
            });
        }

        if (cancelModal) {
            cancelModal.addEventListener('click', () => {
                this.closeModal();
            });
        }

        if (saveCustomer) {
            saveCustomer.addEventListener('click', () => {
                this.saveCustomer();
            });
        }

        // Customer type change
        const customerType = document.getElementById('customerType');
        if (customerType) {
            customerType.addEventListener('change', (e) => {
                this.updateModalOptions(e.target.value);
            });
        }

        // Filters
        this.setupFilters();

        // Modal backdrop click
        const customerModal = document.getElementById('customerModal');
        if (customerModal) {
            customerModal.addEventListener('click', (e) => {
                if (e.target.id === 'customerModal') {
                    this.closeModal();
                }
            });
        }
    }

    setupFilters() {
        // Retail filters
        const retailCategoryFilter = document.getElementById('retailCategoryFilter');
        const retailSegmentFilter = document.getElementById('retailSegmentFilter');
        const retailSearchFilter = document.getElementById('retailSearchFilter');

        if (retailCategoryFilter) {
            retailCategoryFilter.addEventListener('change', () => {
                this.filterCustomers('retail');
            });
        }

        if (retailSegmentFilter) {
            retailSegmentFilter.addEventListener('change', () => {
                this.filterCustomers('retail');
            });
        }

        if (retailSearchFilter) {
            retailSearchFilter.addEventListener('input', () => {
                this.filterCustomers('retail');
            });
        }

        // Business filters
        const businessCategoryFilter = document.getElementById('businessCategoryFilter');
        const businessSegmentFilter = document.getElementById('businessSegmentFilter');
        const businessSearchFilter = document.getElementById('businessSearchFilter');

        if (businessCategoryFilter) {
            businessCategoryFilter.addEventListener('change', () => {
                this.filterCustomers('business');
            });
        }

        if (businessSegmentFilter) {
            businessSegmentFilter.addEventListener('change', () => {
                this.filterCustomers('business');
            });
        }

        if (businessSearchFilter) {
            businessSearchFilter.addEventListener('input', () => {
                this.filterCustomers('business');
            });
        }
    }

    switchSection(sectionId) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[data-tab="${sectionId}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Show section
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        const activeSection = document.getElementById(sectionId);
        if (activeSection) {
            activeSection.classList.add('active');
        }

        // Load section-specific content
        switch(sectionId) {
            case 'analytics':
                this.loadAnalytics();
                break;
            case 'decision-tree':
                this.animateDecisionTree();
                break;
        }
    }

    loadDashboard() {
        // Update metrics
        const analytics = this.data.analytics;
        const totalRevenue = document.getElementById('totalRevenue');
        const totalCustomers = document.getElementById('totalCustomers');
        const monthlyGrowth = document.getElementById('monthlyGrowth');
        const avgLTV = document.getElementById('avgLTV');
        const churnRate = document.getElementById('churnRate');
        const conversionRate = document.getElementById('conversionRate');

        if (totalRevenue) totalRevenue.textContent = `₹${analytics.totalRevenue.toLocaleString()}`;
        if (totalCustomers) totalCustomers.textContent = analytics.totalCustomers;
        if (monthlyGrowth) monthlyGrowth.textContent = `${analytics.monthlyGrowth}%`;
        if (avgLTV) avgLTV.textContent = `₹${analytics.avgLTV.toLocaleString()}`;
        if (churnRate) churnRate.textContent = `${analytics.churnRate}%`;
        if (conversionRate) conversionRate.textContent = `${analytics.conversionRate}%`;

        // Load recent transactions
        this.loadRecentTransactions();
    }

    loadRecentTransactions() {
        const tbody = document.querySelector('#recentTransactionsTable tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        const recentTransactions = this.data.transactions
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        recentTransactions.forEach(transaction => {
            const customer = this.data.customers.find(c => c.id === transaction.customerId);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${this.formatDate(transaction.date)}</td>
                <td>${customer ? customer.name : 'Unknown'}</td>
                <td>₹${transaction.amount.toLocaleString()}</td>
                <td>${transaction.type}</td>
                <td><span class="status-badge status-badge--active">${transaction.status}</span></td>
            `;
            tbody.appendChild(row);
        });
    }

    loadCustomerTables() {
        this.loadRetailCustomers();
        this.loadBusinessCustomers();
    }

    loadRetailCustomers() {
        const tbody = document.querySelector('#retailCustomersTable tbody');
        if (!tbody) return;

        const retailCustomers = this.data.customers.filter(c => c.type === 'Retail');
        this.renderCustomerTable(tbody, retailCustomers);
    }

    loadBusinessCustomers() {
        const tbody = document.querySelector('#businessCustomersTable tbody');
        if (!tbody) return;

        const businessCustomers = this.data.customers.filter(c => c.type === 'Business');
        this.renderCustomerTable(tbody, businessCustomers);
    }

    renderCustomerTable(tbody, customers) {
        tbody.innerHTML = '';

        customers.forEach(customer => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${customer.name}</td>
                <td>${customer.phone}</td>
                <td>${customer.email}</td>
                <td>${customer.category}</td>
                <td>${customer.segment}</td>
                <td>₹${customer.ltv.toLocaleString()}</td>
                <td><span class="status-badge status-badge--${customer.status.toLowerCase()}">${customer.status}</span></td>
                <td>
                    <button class="action-btn action-btn--edit" onclick="crm.editCustomer(${customer.id})">Edit</button>
                    <button class="action-btn action-btn--delete" onclick="crm.deleteCustomer(${customer.id})">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    filterCustomers(type) {
        const customers = this.data.customers.filter(c => c.type === type.charAt(0).toUpperCase() + type.slice(1));
        
        const categoryFilter = document.getElementById(`${type}CategoryFilter`);
        const segmentFilter = document.getElementById(`${type}SegmentFilter`);
        const searchFilter = document.getElementById(`${type}SearchFilter`);

        const categoryValue = categoryFilter ? categoryFilter.value : '';
        const segmentValue = segmentFilter ? segmentFilter.value : '';
        const searchValue = searchFilter ? searchFilter.value.toLowerCase() : '';

        let filteredCustomers = customers.filter(customer => {
            const matchesCategory = !categoryValue || customer.category === categoryValue;
            const matchesSegment = !segmentValue || customer.segment === segmentValue;
            const matchesSearch = !searchValue || 
                customer.name.toLowerCase().includes(searchValue) ||
                customer.email.toLowerCase().includes(searchValue) ||
                customer.phone.includes(searchValue);

            return matchesCategory && matchesSegment && matchesSearch;
        });

        const tbody = document.querySelector(`#${type}CustomersTable tbody`);
        if (tbody) {
            this.renderCustomerTable(tbody, filteredCustomers);
        }
    }

    openCustomerModal(type, customerId = null) {
        this.currentType = type;
        this.currentEditId = customerId;

        const modal = document.getElementById('customerModal');
        const form = document.getElementById('customerForm');
        const title = document.getElementById('modalTitle');

        if (!modal || !form || !title) return;

        title.textContent = customerId ? 'Edit Customer' : 'Add Customer';

        // Reset form first
        form.reset();
        
        // Set the customer type
        const customerTypeSelect = document.getElementById('customerType');
        if (customerTypeSelect) {
            customerTypeSelect.value = type;
        }
        
        // Update modal options based on type
        this.updateModalOptions(type);

        if (customerId) {
            const customer = this.data.customers.find(c => c.id === customerId);
            if (customer) {
                const fields = [
                    'customerName', 'customerPhone', 'customerEmail', 'customerType',
                    'customerCategory', 'customerSegment', 'customerLocation',
                    'customerLTV', 'customerStatus'
                ];
                
                fields.forEach(fieldId => {
                    const field = document.getElementById(fieldId);
                    if (field && customer) {
                        const prop = fieldId.replace('customer', '').toLowerCase();
                        if (prop === 'name') field.value = customer.name;
                        else if (prop === 'phone') field.value = customer.phone;
                        else if (prop === 'email') field.value = customer.email;
                        else if (prop === 'type') field.value = customer.type;
                        else if (prop === 'category') field.value = customer.category;
                        else if (prop === 'segment') field.value = customer.segment;
                        else if (prop === 'location') field.value = customer.location;
                        else if (prop === 'ltv') field.value = customer.ltv;
                        else if (prop === 'status') field.value = customer.status;
                    }
                });
            }
        }

        modal.classList.remove('hidden');
        modal.classList.add('show');
    }

    updateModalOptions(type) {
        const categorySelect = document.getElementById('customerCategory');
        const segmentSelect = document.getElementById('customerSegment');

        if (!categorySelect || !segmentSelect) return;

        // Clear existing options
        categorySelect.innerHTML = '<option value="">Select Category</option>';
        segmentSelect.innerHTML = '<option value="">Select Segment</option>';

        if (type === 'Retail') {
            const retailCategories = [
                { value: 'Investor/Trader', label: 'Investor/Trader' },
                { value: 'Learner/Practitioner', label: 'Learner/Practitioner' }
            ];
            
            const retailSegments = [
                { value: 'Online', label: 'Online' },
                { value: 'Offline', label: 'Offline' }
            ];

            retailCategories.forEach(category => {
                const option = document.createElement('option');
                option.value = category.value;
                option.textContent = category.label;
                categorySelect.appendChild(option);
            });

            retailSegments.forEach(segment => {
                const option = document.createElement('option');
                option.value = segment.value;
                option.textContent = segment.label;
                segmentSelect.appendChild(option);
            });

        } else if (type === 'Business') {
            const businessCategories = [
                { value: 'Family', label: 'Family' },
                { value: 'HNI', label: 'HNI' },
                { value: 'MFD', label: 'MFD' },
                { value: 'AMC', label: 'AMC' },
                { value: 'Prop Desk', label: 'Prop Desk' }
            ];
            
            const businessSegments = [
                { value: 'SaaS', label: 'SaaS' },
                { value: 'PaaS', label: 'PaaS' }
            ];

            businessCategories.forEach(category => {
                const option = document.createElement('option');
                option.value = category.value;
                option.textContent = category.label;
                categorySelect.appendChild(option);
            });

            businessSegments.forEach(segment => {
                const option = document.createElement('option');
                option.value = segment.value;
                option.textContent = segment.label;
                segmentSelect.appendChild(option);
            });
        }
    }

    closeModal() {
        const modal = document.getElementById('customerModal');
        if (modal) {
            modal.classList.remove('show');
            modal.classList.add('hidden');
        }
        this.currentEditId = null;
        this.currentType = null;
    }

    saveCustomer() {
        const getFieldValue = (id) => {
            const field = document.getElementById(id);
            return field ? field.value.trim() : '';
        };

        const customerData = {
            name: getFieldValue('customerName'),
            phone: getFieldValue('customerPhone'),
            email: getFieldValue('customerEmail'),
            type: getFieldValue('customerType'),
            category: getFieldValue('customerCategory'),
            segment: getFieldValue('customerSegment'),
            location: getFieldValue('customerLocation'),
            ltv: parseInt(getFieldValue('customerLTV')) || 0,
            status: getFieldValue('customerStatus'),
            registrationDate: new Date().toISOString().split('T')[0],
            subscriptions: []
        };

        // Validate required fields
        if (!customerData.name || !customerData.phone || !customerData.email || 
            !customerData.type || !customerData.category || !customerData.segment || !customerData.location) {
            alert('Please fill in all required fields');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(customerData.email)) {
            alert('Please enter a valid email address');
            return;
        }

        if (this.currentEditId) {
            // Update existing customer
            const index = this.data.customers.findIndex(c => c.id === this.currentEditId);
            if (index !== -1) {
                this.data.customers[index] = { ...this.data.customers[index], ...customerData };
            }
        } else {
            // Add new customer
            const maxId = Math.max(...this.data.customers.map(c => c.id), 0);
            customerData.id = maxId + 1;
            this.data.customers.push(customerData);
            
            // Add a sample transaction for the new customer
            const sampleTransaction = {
                id: Math.max(...this.data.transactions.map(t => t.id), 0) + 1,
                customerId: customerData.id,
                date: new Date().toISOString().split('T')[0],
                amount: Math.floor(customerData.ltv * 0.1), // 10% of LTV as initial transaction
                type: customerData.type === 'Retail' ? 'Course' : 'License',
                description: `Initial ${customerData.type} subscription`,
                status: 'Completed'
            };
            this.data.transactions.push(sampleTransaction);
        }

        this.saveData();
        this.loadCustomerTables();
        this.updateAnalytics();
        this.closeModal();
        
        // Show success message
        alert('Customer saved successfully!');
    }

    editCustomer(id) {
        const customer = this.data.customers.find(c => c.id === id);
        if (customer) {
            this.openCustomerModal(customer.type, id);
        }
    }

    deleteCustomer(id) {
        if (confirm('Are you sure you want to delete this customer? This will also delete all associated transactions.')) {
            this.data.customers = this.data.customers.filter(c => c.id !== id);
            this.data.transactions = this.data.transactions.filter(t => t.customerId !== id);
            this.saveData();
            this.loadCustomerTables();
            this.updateAnalytics();
            alert('Customer deleted successfully!');
        }
    }

    updateAnalytics() {
        const customers = this.data.customers;
        const transactions = this.data.transactions;

        this.data.analytics = {
            totalRevenue: transactions.reduce((sum, t) => sum + t.amount, 0),
            totalCustomers: customers.length,
            monthlyGrowth: this.calculateGrowthRate(customers),
            avgLTV: customers.length > 0 ? Math.round(customers.reduce((sum, c) => sum + c.ltv, 0) / customers.length) : 0,
            churnRate: this.calculateChurnRate(customers),
            conversionRate: this.calculateConversionRate(customers)
        };

        this.saveData();
        this.loadDashboard();
    }

    calculateGrowthRate(customers) {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        const thisMonth = customers.filter(c => {
            const regDate = new Date(c.registrationDate);
            return regDate.getMonth() === currentMonth && regDate.getFullYear() === currentYear;
        }).length;

        const lastMonth = customers.filter(c => {
            const regDate = new Date(c.registrationDate);
            const lastMonthDate = new Date(currentYear, currentMonth - 1);
            return regDate.getMonth() === lastMonthDate.getMonth() && regDate.getFullYear() === lastMonthDate.getFullYear();
        }).length;

        return lastMonth > 0 ? parseFloat(((thisMonth - lastMonth) / lastMonth * 100).toFixed(1)) : 0;
    }

    calculateChurnRate(customers) {
        const inactiveCustomers = customers.filter(c => c.status === 'Inactive').length;
        return customers.length > 0 ? parseFloat(((inactiveCustomers / customers.length) * 100).toFixed(1)) : 0;
    }

    calculateConversionRate(customers) {
        const activeCustomers = customers.filter(c => c.status === 'Active').length;
        return customers.length > 0 ? parseFloat(((activeCustomers / customers.length) * 100).toFixed(1)) : 0;
    }

    getChartColors() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            return {
                primary: '#3b82f6',
                secondary: '#06b6d4',
                accent: '#fbbf24',
                success: '#10b981',
                warning: '#f59e0b',
                error: '#ef4444',
                text: '#ffffff',
                background: '#1a1b3a',
                grid: '#374151'
            };
        } else {
            return {
                primary: '#1e40af',
                secondary: '#0891b2',
                accent: '#d97706',
                success: '#059669',
                warning: '#d97706',
                error: '#dc2626',
                text: '#1e293b',
                background: '#ffffff',
                grid: '#e5e7eb'
            };
        }
    }

    initializeCharts() {
        this.createRevenueChart();
        this.createSegmentationChart();
        this.createProductChart();
        this.createGeographicChart();
    }

    updateChartsForTheme() {
        // Destroy existing charts
        Chart.helpers.each(Chart.instances, (instance) => {
            instance.destroy();
        });
        
        // Recreate charts with new theme colors
        this.initializeCharts();
    }

    createRevenueChart() {
        const ctx = document.getElementById('revenueChart');
        if (!ctx) return;

        const colors = this.getChartColors();

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
                datasets: [{
                    label: 'Revenue (₹)',
                    data: [150000, 180000, 220000, 195000, 245000, 280000, 320000, 295000, 350000],
                    borderColor: colors.primary,
                    backgroundColor: colors.primary + '20',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: colors.text
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: colors.text
                        },
                        grid: {
                            color: colors.grid
                        }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: colors.text,
                            callback: function(value) {
                                return '₹' + value.toLocaleString();
                            }
                        },
                        grid: {
                            color: colors.grid
                        }
                    }
                }
            }
        });
    }

    createSegmentationChart() {
        const ctx = document.getElementById('segmentationChart');
        if (!ctx) return;

        const colors = this.getChartColors();
        const customers = this.data.customers;
        const retailCount = customers.filter(c => c.type === 'Retail').length;
        const businessCount = customers.filter(c => c.type === 'Business').length;

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Retail', 'Business'],
                datasets: [{
                    data: [retailCount, businessCount],
                    backgroundColor: [colors.primary, colors.secondary],
                    borderWidth: 3,
                    borderColor: colors.background
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: colors.text
                        }
                    }
                }
            }
        });
    }

    createProductChart() {
        const ctx = document.getElementById('productChart');
        if (!ctx) return;

        const colors = this.getChartColors();

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Courses', 'Research', 'SaaS', 'PaaS'],
                datasets: [{
                    label: 'Revenue (₹)',
                    data: [450000, 280000, 650000, 560000],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                    borderColor: colors.primary,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: colors.text
                        },
                        grid: {
                            color: colors.grid
                        }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: colors.text,
                            callback: function(value) {
                                return '₹' + value.toLocaleString();
                            }
                        },
                        grid: {
                            color: colors.grid
                        }
                    }
                }
            }
        });
    }

    createGeographicChart() {
        const ctx = document.getElementById('geographicChart');
        if (!ctx) return;

        const colors = this.getChartColors();
        const customers = this.data.customers;
        const locationCounts = {};
        
        customers.forEach(customer => {
            locationCounts[customer.location] = (locationCounts[customer.location] || 0) + 1;
        });

        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(locationCounts),
                datasets: [{
                    data: Object.values(locationCounts),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    borderWidth: 3,
                    borderColor: colors.background
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: colors.text
                        }
                    }
                }
            }
        });
    }

    loadAnalytics() {
        // Refresh charts with current data when analytics section is loaded
        setTimeout(() => {
            this.initializeCharts();
        }, 100);
    }

    initializeDecisionTree() {
        const nodes = document.querySelectorAll('.tree-node');
        
        nodes.forEach((node, index) => {
            node.addEventListener('click', () => {
                this.handleNodeClick(node);
            });
            
            // Add hover effects for product nodes
            if (node.classList.contains('product-node')) {
                node.addEventListener('mouseenter', () => {
                    this.showProductTooltip(node);
                });
                
                node.addEventListener('mouseleave', () => {
                    this.hideProductTooltip();
                });
            }
        });
    }

    animateDecisionTree() {
        const levels = document.querySelectorAll('.tree-level');
        
        levels.forEach((level, index) => {
            const nodes = level.querySelectorAll('.tree-node');
            nodes.forEach((node, nodeIndex) => {
                node.style.opacity = '0';
                node.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    node.style.transition = 'all 0.6s ease';
                    node.style.opacity = '1';
                    node.style.transform = 'translateY(0)';
                }, (index * 200) + (nodeIndex * 50));
            });
        });
    }

    handleNodeClick(node) {
        const nodeType = node.dataset.node;
        
        // Add click animation
        node.style.transform = 'scale(0.95)';
        setTimeout(() => {
            node.style.transform = 'scale(1)';
        }, 150);

        // Handle different node types
        switch(nodeType) {
            case 'edtech':
                this.showVerticalInfo('edtech');
                break;
            case 'fintech':
                this.showVerticalInfo('fintech');
                break;
            case 'investor-trader':
            case 'learner-practitioner':
                this.showCustomerTypeInfo(nodeType);
                break;
            default:
                if (node.classList.contains('product-node')) {
                    this.showProductDetails(nodeType);
                }
                break;
        }
    }

    showVerticalInfo(vertical) {
        const info = {
            edtech: {
                title: 'EDTECH (Academy) Vertical',
                description: 'Educational services including courses, research, and learning materials for investors, traders, and financial practitioners.',
                products: [
                    'Online & Offline Courses',
                    'Research Library & Tools',
                    'Video Content & Webinars',
                    'Professional Certifications'
                ]
            },
            fintech: {
                title: 'FINTECH (SaaS/PaaS) Vertical',
                description: 'Technology solutions for financial institutions, family offices, and investment professionals.',
                products: [
                    'Portfolio Management CRM',
                    'Trading Platforms',
                    'Analytics & Risk Tools',
                    'Custom Integration Solutions'
                ]
            }
        };

        const data = info[vertical];
        alert(`${data.title}\n\n${data.description}\n\nKey Products:\n${data.products.map(p => '• ' + p).join('\n')}`);
    }

    showCustomerTypeInfo(type) {
        const info = {
            'investor-trader': {
                title: 'Investor/Trader Customer Type',
                description: 'Individual and professional investors looking for market insights and trading education.',
                segments: ['Online Delivery', 'Offline Delivery'],
                priceRange: '₹2,999 - ₹59,999'
            },
            'learner-practitioner': {
                title: 'Learner/Practitioner Customer Type',
                description: 'Finance professionals and students seeking structured learning and research access.',
                segments: ['Research Access', 'Learning Path'],
                priceRange: 'Free - ₹15,999'
            }
        };

        const data = info[type];
        alert(`${data.title}\n\n${data.description}\n\nSegments: ${data.segments.join(', ')}\nPrice Range: ${data.priceRange}`);
    }

    showProductDetails(productId) {
        // This would show detailed product information
        const node = document.querySelector(`[data-node="${productId}"]`);
        if (node) {
            const productName = node.querySelector('h4').textContent;
            const price = node.querySelector('p').textContent;
            
            alert(`Product: ${productName}\nPrice: ${price}\n\nClick to add this product to a customer's subscription.`);
        }
    }

    showProductTooltip(node) {
        // Add visual feedback for product nodes
        node.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.2)';
        node.style.transform = 'translateY(-6px) scale(1.05)';
    }

    hideProductTooltip() {
        // Remove tooltip styles
        document.querySelectorAll('.product-node').forEach(node => {
            node.style.boxShadow = '';
            node.style.transform = '';
        });
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
}

// Initialize the CRM application
const crm = new FintelligenceCRM();