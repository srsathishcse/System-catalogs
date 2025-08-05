// Data storage - embedded from JSON file for easy access
let mockData = {
    "dev": [
        {
            "id": 1,
            "name": "LexisNexis Cloud Credit and MVR API",
            "endpoint": "https://dev-nlservices-ocf/creditdriverscore",
            "username": "nlservices_dev_user",
            "company": "LexisNexis",
            "external": "Y",
            "input_template": "lexisnexis_credit_input",
            "output_template": "lexisnexis_credit_output",
            "environment": "dev"
        },
        {
            "id": 2,
            "name": "Coastal Property Service",
            "endpoint": "https://geodvis.dvlb/mapserver",
            "username": "geodvis_map_user",
            "company": "Coastal Property Services",
            "external": "Y",
            "input_template": "coastal_property_input",
            "output_template": "coastal_property_output",
            "environment": "dev"
        },
        {
            "id": 3,
            "name": "Skywire Communication API",
            "endpoint": "http://edcs-dev/skywire",
            "username": "edcs_skywire_user",
            "company": "Skywire Communications",
            "external": "Y",
            "input_template": "skywire_communication_input",
            "output_template": "skywire_communication_output",
            "environment": "dev"
        },
        {
            "id": 10,
            "name": "Internal HR System",
            "endpoint": "http://internal-hr.company.com/api",
            "username": "hr_api_user",
            "company": "Internal Company",
            "external": "N",
            "input_template": "lexisnexis_credit_input",
            "output_template": "lexisnexis_credit_output",
            "environment": "dev"
        }
    ],

    "uat": [
        {
            "id": 4,
            "name": "LexisNexis Cloud Credit and MVR API",
            "endpoint": "https://test-nlservices-ocf/creditdriverscore",
            "username": "nlservices_test_user",
            "company": "LexisNexis",
            "external": "Y",
            "input_template": "lexisnexis_credit_input",
            "output_template": "lexisnexis_credit_output",
            "environment": "uat"
        },
        {
            "id": 5,
            "name": "Coastal Property Service",
            "endpoint": "https://geodvis.tslb/mapserver",
            "username": "geodvis_test_user",
            "company": "Coastal Property Services",
            "external": "Y",
            "input_template": "coastal_property_input",
            "output_template": "coastal_property_output",
            "environment": "uat"
        },
        {
            "id": 6,
            "name": "Skywire Communication API",
            "endpoint": "http://edcs-test/skywire",
            "username": "edcs_test_user",
            "company": "Skywire Communications",
            "external": "Y",
            "input_template": "skywire_communication_input",
            "output_template": "skywire_communication_output",
            "environment": "uat"
        }
    ],
    "prod": [
        {
            "id": 7,
            "name": "LexisNexis Cloud Credit and MVR API",
            "endpoint": "https://prod-nlservices-ocf/creditdriverscore",
            "username": "nlservices_prod_user",
            "company": "LexisNexis",
            "external": "Y",
            "input_template": "lexisnexis_credit_input",
            "output_template": "lexisnexis_credit_output",
            "environment": "prod"
        },
        {
            "id": 8,
            "name": "Coastal Property Service",
            "endpoint": "https://geodvis.prod/mapserver",
            "username": "geodvis_prod_user",
            "company": "Coastal Property Services",
            "external": "Y",
            "input_template": "coastal_property_input",
            "output_template": "coastal_property_output",
            "environment": "prod"
        },
        {
            "id": 9,
            "name": "Skywire Communication API",
            "endpoint": "http://edcs-prod/skywire",
            "username": "edcs_prod_user",
            "company": "Skywire Communications",
            "external": "Y",
            "input_template": "skywire_communication_input",
            "output_template": "skywire_communication_output",
            "environment": "prod"
        }
    ]
};

// Loading state
let isDataLoaded = false;
let isTemplateDataLoaded = false;

// Store all systems data
let allSystems = [];

// Store current sort state
let currentSort = {
    column: null,
    direction: 'asc'
};

// Store input/output templates
let inputOutputTemplates = {
    "lexisnexis_credit_input": {
        "type": "json",
        "description": "Credit and MVR request",
        "data": {
            "ssn": "123-45-6789",
            "first_name": "John",
            "last_name": "Doe",
            "dob": "1980-01-01",
            "driver_license": "DL123456789"
        }
    },
    "lexisnexis_credit_output": {
        "type": "json",
        "description": "Credit and driving record response",
        "data": {
            "credit_score": 750,
            "mvr_status": "clean",
            "violations": [],
            "credit_report_id": "CR_789"
        }
    },
    "coastal_property_input": {
        "type": "json",
        "description": "Property lookup request",
        "data": {
            "address": "123 Ocean Drive",
            "city": "Miami Beach",
            "state": "FL",
            "zip_code": "33139"
        }
    },
    "coastal_property_output": {
        "type": "json",
        "description": "Property information response",
        "data": {
            "property_id": "CP_456",
            "flood_zone": "AE",
            "coastal_risk": "moderate",
            "property_value": 850000
        }
    },
    "skywire_communication_input": {
        "type": "json",
        "description": "Communication request",
        "data": {
            "recipient": "+1234567890",
            "message_type": "sms",
            "content": "Your verification code is 123456",
            "priority": "high"
        }
    },
    "skywire_communication_output": {
        "type": "json",
        "description": "Communication response",
        "data": {
            "message_id": "SW_789",
            "status": "delivered",
            "timestamp": "2024-01-15T14:30:00Z",
            "cost": 0.05
        }
    },
    "customer_input": {
        "type": "json",
        "description": "Customer API request",
        "data": {
            "customer_id": "CUST_123",
            "action": "lookup",
            "fields": ["name", "address", "phone"]
        }
    },
    "customer_output": {
        "type": "json",
        "description": "Customer API response",
        "data": {
            "customer_id": "CUST_123",
            "name": "John Smith",
            "address": "123 Main St",
            "phone": "+1234567890",
            "status": "active"
        }
    },
    "billing_input": {
        "type": "json",
        "description": "Billing system request",
        "data": {
            "account_id": "ACC_456",
            "billing_period": "2024-01",
            "action": "generate_invoice"
        }
    },
    "billing_output": {
        "type": "json",
        "description": "Billing system response",
        "data": {
            "invoice_id": "INV_789",
            "amount": 1250.00,
            "due_date": "2024-02-15",
            "status": "generated"
        }
    },
    "shipping_input": {
        "type": "json",
        "description": "Shipping API request",
        "data": {
            "tracking_number": "SHIP_123456",
            "action": "track"
        }
    },
    "shipping_output": {
        "type": "json",
        "description": "Shipping API response",
        "data": {
            "tracking_number": "SHIP_123456",
            "status": "in_transit",
            "location": "Distribution Center",
            "estimated_delivery": "2024-01-20"
        }
    },
    "payment_gateway_input": {
        "type": "json",
        "description": "Payment gateway request",
        "data": {
            "amount": 99.99,
            "currency": "USD",
            "payment_method": "credit_card",
            "card_token": "tok_abc123"
        }
    },
    "payment_gateway_output": {
        "type": "json",
        "description": "Payment gateway response",
        "data": {
            "transaction_id": "txn_456789",
            "status": "approved",
            "amount_charged": 99.99,
            "fees": 2.97
        }
    },
    "document_input": {
        "type": "json",
        "description": "Document management request",
        "data": {
            "document_id": "DOC_789",
            "action": "retrieve",
            "format": "pdf"
        }
    },
    "document_output": {
        "type": "json",
        "description": "Document management response",
        "data": {
            "document_id": "DOC_789",
            "download_url": "https://docs.example.com/download/DOC_789",
            "size": "2.4MB",
            "status": "ready"
        }
    }
};

// Load input/output templates
async function loadInputOutputTemplates() {
    try {
        // Try to load from external file first
        const response = await fetch('input-output-data.json');
        if (response.ok) {
            const data = await response.json();
            inputOutputTemplates = data.templates;
            console.log('Input/Output templates loaded from external file');
        } else {
            console.log('Using embedded template data');
        }
        isTemplateDataLoaded = true;
    } catch (error) {
        console.log('Using embedded template data due to fetch error:', error.message);
        // Templates are already embedded above, so we're good
        isTemplateDataLoaded = true;
    }
}

// Get formatted data from template
function getTemplateData(templateId) {
    if (!templateId) {
        return 'No template specified';
    }
    
    if (!inputOutputTemplates[templateId]) {
        return `Template ID: ${templateId}\n(Template definition not found)`;
    }
    
    const template = inputOutputTemplates[templateId];
    return `${template.description}:\n${JSON.stringify(template.data, null, 2)}`;
}

// Initialize data
async function initializeData() {
    // Load templates first
    await loadInputOutputTemplates();
    
    // Initialize allSystems array from the embedded data
    allSystems = [...(mockData.dev || []), ...(mockData.uat || []), ...(mockData.prod || [])];
    
    // Data is loaded
    isDataLoaded = true;
    
    // Show the first environment
    filterByEnvironment();
}

// Filter systems by environment
function filterByEnvironment() {
    clearSearch(); // Clear search when changing environment
    const selectedEnvironment = document.getElementById('environment').value;
    const environmentSystems = mockData[selectedEnvironment] || [];
    // Only show systems where external = "Y"
    const filteredSystems = environmentSystems.filter(system => system.external === 'Y');
    console.log('Environment systems:', environmentSystems);
    console.log('Filtered systems (external=Y only):', filteredSystems);
    // Apply sorting
    const sortedSystems = sortSystems(filteredSystems);
    renderSystems(sortedSystems);
}

// Search systems functionality
function searchSystems() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const selectedEnvironment = document.getElementById('environment').value;
    const environmentSystems = mockData[selectedEnvironment] || [];
    
    // Reset pagination when searching
    systemsCurrentPage = 1;
    
    // First filter to only show systems where external = "Y"
    const externalSystems = environmentSystems.filter(system => system.external === 'Y');
    
    if (searchTerm === '') {
        // If search is empty, show all external systems for current environment
        const sortedSystems = sortSystems(externalSystems);
        renderSystems(sortedSystems);
        return;
    }
    
    // Filter external systems based on search term
    const filteredSystems = externalSystems.filter(system => {
        const inputData = getTemplateData(system.input_template);
        const outputData = getTemplateData(system.output_template);
        
        return system.name.toLowerCase().includes(searchTerm) ||
               system.endpoint.toLowerCase().includes(searchTerm) ||
               system.username.toLowerCase().includes(searchTerm) ||
               system.company.toLowerCase().includes(searchTerm) ||
               (system.external && system.external.toLowerCase().includes(searchTerm)) ||
               (inputData && inputData.toLowerCase().includes(searchTerm)) ||
               (outputData && outputData.toLowerCase().includes(searchTerm));
    });
    
    // Apply sorting
    const sortedSystems = sortSystems(filteredSystems);
    renderSystems(sortedSystems);
}

// Clear search when environment changes
function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = '';
    }
}

// Sort table functionality
function sortTable(column) {
    // Toggle sort direction if same column, otherwise default to ascending
    if (currentSort.column === column) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
        currentSort.column = column;
        currentSort.direction = 'asc';
    }
    
    // Update sort indicators
    updateSortIndicators();
    
    // Re-apply current filters with sorting
    if (document.getElementById('searchInput').value.trim()) {
        searchSystems();
    } else {
        filterByEnvironment();
    }
}

// Update visual sort indicators
function updateSortIndicators() {
    // Clear all indicators
    const indicators = document.querySelectorAll('.sort-indicator');
    indicators.forEach(indicator => {
        indicator.className = 'sort-indicator';
    });
    
    // Set current sort indicator
    if (currentSort.column) {
        const currentIndicator = document.getElementById(`sort-${currentSort.column}`);
        if (currentIndicator) {
            currentIndicator.className = `sort-indicator ${currentSort.direction}`;
        }
    }
}

// Sort systems array
function sortSystems(systems) {
    if (!currentSort.column) return systems;
    
    return [...systems].sort((a, b) => {
        let aValue = a[currentSort.column] || '';
        let bValue = b[currentSort.column] || '';
        
        // Convert to string for consistent comparison
        aValue = aValue.toString().toLowerCase();
        bValue = bValue.toString().toLowerCase();
        
        if (aValue < bValue) {
            return currentSort.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
            return currentSort.direction === 'asc' ? 1 : -1;
        }
        return 0;
    });
}

// Render systems in the table
function renderSystems(systems) {
    const emptyState = document.getElementById('emptyState');
    const table = document.getElementById('systemsTable');
    const searchTerm = document.getElementById('searchInput').value.trim();
    const isAdmin = userRole === 'admin';
    
    // Store current systems data for pagination
    currentSystemsData = systems;
    
    if (systems.length === 0) {
        table.style.display = 'none';
        emptyState.style.display = 'block';
        document.getElementById('systemsPagination').style.display = 'none';
        
        // Update empty state message based on search
        const emptyStateTitle = emptyState.querySelector('h3');
        const emptyStateText = emptyState.querySelector('p');
        
        if (searchTerm) {
            emptyStateTitle.textContent = 'No matching systems found';
            emptyStateText.textContent = `No systems match your search for "${searchTerm}". Try a different search term.`;
        } else {
            emptyStateTitle.textContent = 'No systems found';
            emptyStateText.textContent = 'No third-party systems are configured for this environment.';
        }
        return;
    }
    
    table.style.display = 'table';
    emptyState.style.display = 'none';
    
    // Use pagination for systems
    displayPaginatedSystems(systems);
    updateSystemsPagination(systems.length);
}

// Format content preview with view button if needed
function formatContentPreview(content, type, systemId) {
    if (!content) return '-';
    
    const maxLength = 100;
    const escaped = escapeHtml(content);
    
    if (escaped.length <= maxLength) {
        return `<div class="content-preview">${escaped}</div>`;
    }
    
    const truncated = escaped.substring(0, maxLength);
    return `
        <div class="content-preview content-truncated">${truncated}...</div>
        <button class="view-btn" onclick="viewContent('${type}', ${systemId})" title="View full content">View Full</button>
    `;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Modal functions (original showAddSystemModal moved to role-based section)

function closeAddSystemModal() {
    document.getElementById('addSystemModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('addSystemForm').reset();
}

// Edit modal functions
function showEditSystemModal() {
    document.getElementById('editSystemModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeEditSystemModal() {
    document.getElementById('editSystemModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('editSystemForm').reset();
}

// Delete modal functions
function showDeleteConfirmModal() {
    document.getElementById('deleteConfirmModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeDeleteConfirmModal() {
    document.getElementById('deleteConfirmModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// View content modal functions
function showViewContentModal() {
    document.getElementById('viewContentModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    // Prevent text selection outside modal
    document.body.classList.add('modal-open');
}

function closeViewContentModal() {
    document.getElementById('viewContentModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    // Restore text selection outside modal
    document.body.classList.remove('modal-open');
}

// View full content
function viewContent(type, systemId) {
    const system = allSystems.find(s => s.id === systemId);
    if (!system) {
        showNotification('System not found!', 'error');
        return;
    }
    
    const title = `${system.name} - ${type.charAt(0).toUpperCase() + type.slice(1)}`;
    let content;
    
    if (type === 'input') {
        // Use raw value if available (from import), otherwise template lookup
        if (system.raw_input_template) {
            content = system.raw_input_template;
        } else {
            content = getTemplateData(system.input_template);
        }
    } else {
        // Use raw value if available (from import), otherwise template lookup
        if (system.raw_output_template) {
            content = system.raw_output_template;
        } else {
            content = getTemplateData(system.output_template);
        }
    }
    
    document.getElementById('viewContentTitle').textContent = title;
    document.getElementById('viewContentText').textContent = content || 'No content available';
    
    showViewContentModal();
}

// Add new system
function addNewSystem(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const inputValue = document.getElementById('systemInput').value;
    const outputValue = document.getElementById('systemOutput').value;
    
    const newSystem = {
        id: Date.now(), // Simple ID generation
        name: document.getElementById('systemName').value,
        endpoint: document.getElementById('systemUrl').value,
        username: document.getElementById('systemUsername').value,
        company: document.getElementById('systemOwner').value,
        external: document.getElementById('systemExternal').value,
        input_template: inputValue,
        output_template: outputValue,
        environment: document.getElementById('systemEnvironment').value
    };
    
    // Set raw template data for display (preserve user's exact input)
    if (inputValue) {
        newSystem.raw_input_template = inputValue;
    }
    if (outputValue) {
        newSystem.raw_output_template = outputValue;
    }
    
    // Add to mock data
    const environment = newSystem.environment;
    if (!mockData[environment]) {
        mockData[environment] = [];
    }
    mockData[environment].push(newSystem);
    
    // Update all systems array
    allSystems.push(newSystem);
    
    // Close modal
    closeAddSystemModal();
    
    // Update the environment selector to match the new system's environment
    document.getElementById('environment').value = environment;
    
    // Refresh the display
    filterByEnvironment();
    
    // Show success message
    showNotification('System added successfully!', 'success');
}

// Export individual system data as readable text
function exportSystem(systemId) {
    try {
        const system = allSystems.find(s => s.id === systemId);
        if (!system) {
            showNotification('System not found!', 'error');
            return;
        }
        
        // Create human-readable text format
        const exportDate = new Date().toLocaleString();
        const textContent = `
═══════════════════════════════════════════════════════════════
                    THIRD-PARTY SYSTEM DETAILS
═══════════════════════════════════════════════════════════════

📋 SYSTEM INFORMATION
────────────────────────────────────────────────────────────────
System Name     : ${system.name}
Environment     : ${system.environment.toUpperCase()}
System Endpoint : ${system.endpoint}
Username        : ${system.username}
Company/Contact : ${system.company}
External System : ${system.external || 'N'}
Export Date     : ${exportDate}

🔤 INPUT FORMAT
────────────────────────────────────────────────────────────────
${getTemplateData(system.input_template) || 'No input format specified'}

📤 OUTPUT FORMAT  
────────────────────────────────────────────────────────────────
${getTemplateData(system.output_template) || 'No output format specified'}

═══════════════════════════════════════════════════════════════
Generated by Third-Party Systems Dashboard
═══════════════════════════════════════════════════════════════
        `.trim();
        
        const dataBlob = new Blob([textContent], {type: 'text/plain'});
        
        // Create filename based on system name and environment
        const safeName = system.name.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '-').toLowerCase();
        const filename = `${system.environment.toUpperCase()}-${safeName}-details.txt`;
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification(`${system.name} details exported as text file!`, 'success');
        
    } catch (error) {
        console.error('Error exporting system data:', error);
        showNotification('Failed to export system data!', 'error');
    }
}

// Export all systems in current environment as readable text
function exportAllCurrentEnvironment() {
    try {
        const currentEnvironment = document.getElementById('environment').value;
        const currentSystems = mockData[currentEnvironment] || [];
        
        if (currentSystems.length === 0) {
            showNotification('No systems found in current environment!', 'error');
            return;
        }
        
        const exportDate = new Date().toLocaleString();
        let textContent = `
═══════════════════════════════════════════════════════════════
           THIRD-PARTY SYSTEMS - ${currentEnvironment.toUpperCase()} ENVIRONMENT
═══════════════════════════════════════════════════════════════

Export Date: ${exportDate}
Total Systems: ${currentSystems.length}

`;

        currentSystems.forEach((system, index) => {
            textContent += `
${'█'.repeat(65)}
SYSTEM ${index + 1}: ${system.name}
${'█'.repeat(65)}

📋 BASIC INFORMATION
────────────────────────────────────────────────────────────────
System Name     : ${system.name}
Environment     : ${system.environment.toUpperCase()}
System Endpoint : ${system.endpoint}
Username        : ${system.username}
Company/Contact : ${system.company}
External System : ${system.external || 'N'}

🔤 INPUT FORMAT
────────────────────────────────────────────────────────────────
${getTemplateData(system.input_template) || 'No input format specified'}

📤 OUTPUT FORMAT
────────────────────────────────────────────────────────────────
${getTemplateData(system.output_template) || 'No output format specified'}

`;
        });

        textContent += `
═══════════════════════════════════════════════════════════════
Generated by Third-Party Systems Dashboard
Total Systems Exported: ${currentSystems.length}
Environment: ${currentEnvironment.toUpperCase()}
═══════════════════════════════════════════════════════════════
        `.trim();
        
        const dataBlob = new Blob([textContent], {type: 'text/plain'});
        const filename = `${currentEnvironment.toUpperCase()}-All-Systems-Details.txt`;
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification(`All ${currentEnvironment.toUpperCase()} systems exported as text file!`, 'success');
        
    } catch (error) {
        console.error('Error exporting all systems:', error);
        showNotification('Failed to export all systems!', 'error');
    }
}



// Edit system functionality (moved to role-based section)
let systemToEdit = null;

function updateSystem(event) {
    event.preventDefault();
    
    if (!systemToEdit) {
        showNotification('No system selected for editing!', 'error');
        return;
    }
    
    // Get the updated values
    const inputValue = document.getElementById('editSystemInput').value;
    const outputValue = document.getElementById('editSystemOutput').value;
    
    const updatedSystem = {
        id: systemToEdit.id,
        name: document.getElementById('editSystemName').value,
        endpoint: document.getElementById('editSystemUrl').value,
        username: document.getElementById('editSystemUsername').value,
        company: document.getElementById('editSystemOwner').value,
        external: document.getElementById('editSystemExternal').value,
        input_template: inputValue,
        output_template: outputValue,
        environment: document.getElementById('editSystemEnvironment').value
    };
    
    // Set raw template data for display (preserve user's exact input)
    if (inputValue) {
        updatedSystem.raw_input_template = inputValue;
    }
    if (outputValue) {
        updatedSystem.raw_output_template = outputValue;
    }
    
    // Check if environment changed
    const oldEnvironment = systemToEdit.environment;
    const newEnvironment = updatedSystem.environment;
    
    // Remove from old environment in mockData
    const oldEnvIndex = mockData[oldEnvironment].findIndex(system => system.id === systemToEdit.id);
    if (oldEnvIndex !== -1) {
        mockData[oldEnvironment].splice(oldEnvIndex, 1);
    }
    
    // Add to new environment in mockData
    if (!mockData[newEnvironment]) {
        mockData[newEnvironment] = [];
    }
    mockData[newEnvironment].push(updatedSystem);
    
    // Update in allSystems array
    const allSystemsIndex = allSystems.findIndex(system => system.id === systemToEdit.id);
    if (allSystemsIndex !== -1) {
        allSystems[allSystemsIndex] = updatedSystem;
    }
    
    // Close modal
    closeEditSystemModal();
    
    // Update the environment selector if changed
    document.getElementById('environment').value = newEnvironment;
    
    // Refresh the display
    filterByEnvironment();
    
    // Show success message
    showNotification('System updated successfully!', 'success');
    
    // Reset
    systemToEdit = null;
}

// Delete system functionality (moved to role-based section)
let systemToDelete = null;

function confirmDelete() {
    if (!systemToDelete) {
        showNotification('No system selected for deletion!', 'error');
        return;
    }
    
    // Remove from mockData
    const environment = systemToDelete.environment;
    const envIndex = mockData[environment].findIndex(system => system.id === systemToDelete.id);
    if (envIndex !== -1) {
        mockData[environment].splice(envIndex, 1);
    }
    
    // Remove from allSystems array
    const allSystemsIndex = allSystems.findIndex(system => system.id === systemToDelete.id);
    if (allSystemsIndex !== -1) {
        allSystems.splice(allSystemsIndex, 1);
    }
    
    // Close modal
    closeDeleteConfirmModal();
    
    // Refresh the display
    filterByEnvironment();
    
    // Show success message
    showNotification('System deleted successfully!', 'success');
    
    // Reset
    systemToDelete = null;
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${escapeHtml(message)}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles for notification
    let backgroundColor = '#667eea'; // default
    if (type === 'success') backgroundColor = '#48bb78';
    if (type === 'error') backgroundColor = '#e53e3e';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${backgroundColor};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add notification to page
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// DISABLED: Close modal when clicking outside
// If you want to enable clicking outside to close modal, uncomment the code below
/*
window.addEventListener('click', function(event) {
    const addModal = document.getElementById('addSystemModal');
    const editModal = document.getElementById('editSystemModal');
    const deleteModal = document.getElementById('deleteConfirmModal');
    const viewModal = document.getElementById('viewContentModal');
    const importModal = document.getElementById('importModal');
    
    if (event.target === addModal) {
        closeAddSystemModal();
    } else if (event.target === editModal) {
        closeEditSystemModal();
    } else if (event.target === deleteModal) {
        closeDeleteConfirmModal();
    } else if (event.target === viewModal) {
        closeViewContentModal();
    } else if (event.target === importModal) {
        closeImportModal();
    }
});
*/

// Handle escape key and clear filters shortcut
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        // Close any open modal
        closeAddSystemModal();
        closeEditSystemModal();
        closeDeleteConfirmModal();
        closeViewContentModal();
        closeImportModal();
    }
    
    // Clear all filters with Ctrl+Shift+C
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'C') {
        event.preventDefault();
        clearAllFilters();
    }
});

// Role management
let userRole = 'user'; // Default to user role

// Check user role and redirect if not set
function checkUserRole() {
    const role = sessionStorage.getItem('userRole');
    if (!role) {
        // Redirect to login if no role is set
        window.location.href = 'index.html';
        return false;
    }
    userRole = role;
    return true;
}

// Apply role-based UI modifications
function applyRolePermissions() {
    const isAdmin = userRole === 'admin';
    
    // Show/hide admin-only elements
    const addSystemBtn = document.getElementById('addSystemBtn');
    const importSystemBtn = document.getElementById('importSystemBtn');
    const emptyStateAddBtn = document.getElementById('emptyStateAddBtn');
    const actionsHeader = document.getElementById('actionsHeader');
    
    if (addSystemBtn) {
        addSystemBtn.style.display = isAdmin ? 'block' : 'none';
    }
    if (importSystemBtn) {
        importSystemBtn.style.display = isAdmin ? 'block' : 'none';
    }
    if (emptyStateAddBtn) {
        emptyStateAddBtn.style.display = isAdmin ? 'block' : 'none';
    }
    // Keep actions column visible for users (they can export)
    if (actionsHeader) {
        actionsHeader.style.display = 'table-cell';
        actionsHeader.textContent = isAdmin ? 'Actions' : 'Export';
    }
    
    // Update role indicator
    const roleIndicator = document.getElementById('currentRole');
    if (roleIndicator) {
        roleIndicator.innerHTML = `
            <span class="role-badge ${userRole}">
                ${userRole === 'admin' ? '👑 Administrator' : '👤 User (Read-Only)'}
            </span>
        `;
    }
}

// Logout function
function logout() {
    sessionStorage.removeItem('userRole');
    window.location.href = 'index.html';
}

// Role-based function restrictions
function showAddSystemModal() {
    if (userRole !== 'admin') {
        showNotification('Access denied. Admin privileges required.', 'error');
        return;
    }
    document.getElementById('addSystemModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function editSystem(systemId) {
    if (userRole !== 'admin') {
        showNotification('Access denied. Admin privileges required.', 'error');
        return;
    }
    
    // Find the system to edit
    systemToEdit = allSystems.find(system => system.id === systemId);
    
    if (!systemToEdit) {
        showNotification('System not found!', 'error');
        return;
    }
    
    // Populate the edit form
    document.getElementById('editSystemId').value = systemToEdit.id;
    document.getElementById('editSystemName').value = systemToEdit.name;
    document.getElementById('editSystemUrl').value = systemToEdit.endpoint;
    document.getElementById('editSystemUsername').value = systemToEdit.username;
    document.getElementById('editSystemOwner').value = systemToEdit.company;
    document.getElementById('editSystemExternal').value = systemToEdit.external;
    // Use raw template data if available, otherwise resolve template ID to actual content
    let inputContent = systemToEdit.raw_input_template;
    let outputContent = systemToEdit.raw_output_template;
    
    // If no raw content, try to get the actual template content from template ID
    if (!inputContent && systemToEdit.input_template) {
        if (inputOutputTemplates[systemToEdit.input_template]) {
            const template = inputOutputTemplates[systemToEdit.input_template];
            inputContent = `${template.description}:\n${JSON.stringify(template.data, null, 2)}`;
        } else {
            inputContent = systemToEdit.input_template;
        }
    }
    
    if (!outputContent && systemToEdit.output_template) {
        if (inputOutputTemplates[systemToEdit.output_template]) {
            const template = inputOutputTemplates[systemToEdit.output_template];
            outputContent = `${template.description}:\n${JSON.stringify(template.data, null, 2)}`;
        } else {
            outputContent = systemToEdit.output_template;
        }
    }
    
    document.getElementById('editSystemInput').value = inputContent || '';
    document.getElementById('editSystemOutput').value = outputContent || '';
    document.getElementById('editSystemEnvironment').value = systemToEdit.environment;
    
    // Show the edit modal
    showEditSystemModal();
}

function deleteSystem(systemId) {
    if (userRole !== 'admin') {
        showNotification('Access denied. Admin privileges required.', 'error');
        return;
    }
    
    // Find the system to delete
    systemToDelete = allSystems.find(system => system.id === systemId);
    
    if (!systemToDelete) {
        showNotification('System not found!', 'error');
        return;
    }
    
    // Populate the delete confirmation modal
    document.getElementById('deleteSystemName').textContent = systemToDelete.name;
    document.getElementById('deleteSystemUrl').textContent = systemToDelete.endpoint;
    
    // Show the delete confirmation modal
    showDeleteConfirmModal();
}

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check user role and redirect if needed
    if (!checkUserRole()) {
        return;
    }
    
    // Apply role-based permissions
    applyRolePermissions();
    
    // Initialize data and show the dashboard
    initializeData();
    
    // Prevent modal content clicks from bubbling up to close the modal
    const modalContents = document.querySelectorAll('.modal-content');
    modalContents.forEach(function(modalContent) {
        modalContent.addEventListener('click', function(event) {
            console.log('Clicked inside modal content, preventing close');
            event.stopPropagation();
        });
    });
    
    // Also prevent clicks on form elements from bubbling up
    const formElements = document.querySelectorAll('.modal input, .modal textarea, .modal select, .modal button:not(.close), .modal label, .modal .form-group');
    formElements.forEach(function(element) {
        element.addEventListener('click', function(event) {
            console.log('Clicked on form element:', event.target.tagName, event.target.className);
            event.stopPropagation();
        });
    });
});

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        font-weight: bold;
        cursor: pointer;
        padding: 0;
        opacity: 0.8;
        transition: opacity 0.3s ease;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
    
    /* Prevent text selection outside modal when modal is open */
    body.modal-open * {
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
    }
    
    /* Allow text selection only inside modal content */
    body.modal-open .modal-content,
    body.modal-open .modal-content *,
    body.modal-open .selectable-content,
    body.modal-open .selectable-content * {
        -webkit-user-select: text;
        -moz-user-select: text;
        -ms-user-select: text;
        user-select: text;
    }
`;
document.head.appendChild(style);

// Import functionality
let importedData = [];
let currentImportMethod = null;

// Show import modal (admin only)
function showImportModal() {
    if (userRole !== 'admin') {
        showNotification('Access denied. Admin privileges required.', 'error');
        return;
    }
    document.getElementById('importModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    resetImportModal();
}

function closeImportModal() {
    document.getElementById('importModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    resetImportModal();
}

function resetImportModal() {
    currentImportMethod = null;
    importedData = [];
    window.rawExcelData = null; // Clear raw data
    
    // Reset visibility
    document.querySelector('.import-options').style.display = 'block';
    document.getElementById('fileImportSection').style.display = 'none';
    document.getElementById('textImportSection').style.display = 'none';
    document.getElementById('importOptionsSection').style.display = 'none';
    document.getElementById('fileInfo').style.display = 'none';
    document.getElementById('importPreview').style.display = 'none';
    
    // Reset buttons
    document.getElementById('processImportBtn').style.display = 'none';
    document.getElementById('confirmImportBtn').style.display = 'none';
    
    // Reset form
    document.getElementById('fileInput').value = '';
    document.getElementById('importTextArea').value = '';
    document.getElementById('targetEnvironment').value = 'dev';
}

function selectImportMethod(method) {
    currentImportMethod = method;
    
    // Hide selection screen
    document.querySelector('.import-options').style.display = 'none';
    
    if (method === 'file') {
        document.getElementById('fileImportSection').style.display = 'block';
    } else if (method === 'text') {
        document.getElementById('textImportSection').style.display = 'block';
        document.getElementById('processImportBtn').style.display = 'inline-block';
    }
}

// File upload handlers
function handleDragOver(event) {
    event.preventDefault();
    event.currentTarget.classList.add('dragover');
}

function handleDragLeave(event) {
    event.currentTarget.classList.remove('dragover');
}

function handleFileDrop(event) {
    event.preventDefault();
    event.currentTarget.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        processFile(file);
    }
}

function processFile(file) {
    // Validate file type
    const allowedTypes = ['text/csv', 'application/json', 'text/plain', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    const isValidType = allowedTypes.includes(file.type) || 
                       file.name.endsWith('.csv') || 
                       file.name.endsWith('.json') ||
                       file.name.endsWith('.xlsx') ||
                       file.name.endsWith('.xls');
    
    if (!isValidType) {
        showNotification('Please select a CSV, JSON, or Excel file.', 'error');
        return;
    }
    
    // Show file info
    document.getElementById('fileName').textContent = file.name;
    document.getElementById('fileSize').textContent = formatFileSize(file.size);
    document.getElementById('fileType').textContent = file.type || 'Unknown';
    document.getElementById('fileInfo').style.display = 'block';
    document.getElementById('processImportBtn').style.display = 'inline-block';
    
    // Read file content based on type
    const isExcel = file.name.endsWith('.xlsx') || file.name.endsWith('.xls');
    
    if (isExcel) {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                processExcelData(workbook);
            } catch (error) {
                console.error('Excel parsing error:', error);
                showNotification('Failed to parse Excel file. Please check the file format.', 'error');
            }
        };
        reader.readAsArrayBuffer(file);
    } else {
        const reader = new FileReader();
        reader.onload = function(e) {
            const content = e.target.result;
            const format = file.name.endsWith('.json') ? 'json' : 'csv';
            processImportData(content, format);
        };
        reader.readAsText(file);
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function processImport() {
    let content, format;
    
    if (currentImportMethod === 'text') {
        content = document.getElementById('importTextArea').value.trim();
        format = document.getElementById('importFormat').value;
        
        if (!content) {
            showNotification('Please enter data content.', 'error');
            return;
        }
        
        // Handle excel format (treat as CSV for pasted data)
        if (format === 'excel') {
            format = 'csv';
        }
        
        processImportData(content, format);
    } else {
        // File method already processed in processFile
        showImportOptions();
    }
}

function processImportData(content, format) {
    try {
        let parsedData = [];
        
        if (format === 'json') {
            const jsonData = JSON.parse(content);
            parsedData = Array.isArray(jsonData) ? jsonData : [jsonData];
            
            // Process JSON template fields to handle complex content
            parsedData = processJsonTemplateFields(parsedData);
        } else if (format === 'csv') {
            parsedData = parseCSV(content);
        }
        
        // Store raw data for preview
        window.rawExcelData = parsedData;
        
        // Validate and normalize data
        importedData = validateAndNormalizeData(parsedData);
        
        if (importedData.length === 0) {
            showNotification('No valid systems found in the imported data.', 'error');
            return;
        }
        
        showImportOptions();
    } catch (error) {
        console.error('Import processing error:', error);
        showNotification('Failed to parse import data. Please check the format.', 'error');
    }
}

function parseCSV(content) {
    const lines = content.split('\n').filter(line => line.trim());
    if (lines.length < 2) {
        throw new Error('CSV must have at least a header row and one data row');
    }
    
    const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
    const data = [];
    
    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
        const obj = {};
        
        headers.forEach((header, index) => {
            obj[header] = values[index] || '';
        });
        
        data.push(obj);
    }
    
    return data;
}

// Process JSON template fields to handle complex content
function processJsonTemplateFields(jsonArray) {
    return jsonArray.map(item => {
        const processedItem = { ...item };
        
        // Handle input_template field
        if (processedItem.input_template) {
            const inputValue = processedItem.input_template;
            
            // Try to detect if it's a complex template content
            if (typeof inputValue === 'string' && (
                inputValue.includes('{') || 
                inputValue.includes('[') || 
                inputValue.includes('\n') || 
                inputValue.includes(':') ||
                inputValue.length > 50
            )) {
                // Store as raw template content for display
                processedItem.raw_input_template = inputValue;
                // Keep original for system processing
                processedItem.input_template = inputValue;
            } else {
                // Simple template ID
                processedItem.raw_input_template = inputValue;
            }
        }
        
        // Handle output_template field
        if (processedItem.output_template) {
            const outputValue = processedItem.output_template;
            
            // Try to detect if it's a complex template content
            if (typeof outputValue === 'string' && (
                outputValue.includes('{') || 
                outputValue.includes('[') || 
                outputValue.includes('\n') || 
                outputValue.includes(':') ||
                outputValue.length > 50
            )) {
                // Store as raw template content for display
                processedItem.raw_output_template = outputValue;
                // Keep original for system processing
                processedItem.output_template = outputValue;
            } else {
                // Simple template ID
                processedItem.raw_output_template = outputValue;
            }
        }
        
        // Handle object-type template fields (if JSON contains nested objects)
        if (typeof processedItem.input_template === 'object') {
            processedItem.raw_input_template = JSON.stringify(processedItem.input_template, null, 2);
            processedItem.input_template = JSON.stringify(processedItem.input_template);
        }
        
        if (typeof processedItem.output_template === 'object') {
            processedItem.raw_output_template = JSON.stringify(processedItem.output_template, null, 2);
            processedItem.output_template = JSON.stringify(processedItem.output_template);
        }
        
        return processedItem;
    });
}

function validateAndNormalizeData(data) {
    const validSystems = [];
    const requiredFields = ['name', 'endpoint', 'username', 'company'];
    
    data.forEach((item, index) => {
        const system = {};
        
        // Check required fields
        const missingFields = requiredFields.filter(field => !item[field]);
        if (missingFields.length > 0) {
            console.warn(`Row ${index + 1}: Missing required fields: ${missingFields.join(', ')}`);
            return;
        }
        
        // Normalize field names and values
        system.id = item.id || Date.now() + Math.random();
        system.name = item.name || item.Name || '';
        system.endpoint = item.endpoint || item.Endpoint || item.url || item.URL || '';
        system.username = item.username || item.Username || item.user || item.User || '';
        system.company = item.company || item.Company || item.owner || item.Owner || '';
        system.external = item.external || item.External || 'Y';
        system.input_template = item.input_template || item.input || item.Input || '';
        system.output_template = item.output_template || item.output || item.Output || '';
        system.environment = item.environment || item.Environment || 'dev';
        
        // Preserve raw template values for display
        if (system.input_template) {
            system.raw_input_template = system.input_template;
        }
        if (system.output_template) {
            system.raw_output_template = system.output_template;
        }
        
        // Validate environment
        if (!['dev', 'uat', 'prod'].includes(system.environment)) {
            system.environment = 'dev';
        }
        
        validSystems.push(system);
    });
    
    return validSystems;
}

function showImportOptions() {
    document.getElementById('fileImportSection').style.display = 'none';
    document.getElementById('textImportSection').style.display = 'none';
    document.getElementById('importOptionsSection').style.display = 'block';
    document.getElementById('processImportBtn').style.display = 'none';
    
    // Show preview
    displayImportPreview();
    document.getElementById('confirmImportBtn').style.display = 'inline-block';
}

function displayImportPreview() {
    const previewCount = document.getElementById('previewCount');
    const previewTableHead = document.getElementById('previewTableHead');
    const previewTableBody = document.getElementById('previewTableBody');
    
    // Use raw Excel data for preview if available, otherwise use processed data
    const previewData = window.rawExcelData || importedData;
    previewCount.textContent = `${previewData.length} systems found`;
    
    if (previewData.length === 0) {
        previewTableHead.innerHTML = '<tr><th>No data to preview</th></tr>';
        previewTableBody.innerHTML = '';
        document.getElementById('importPreview').style.display = 'block';
        return;
    }
    
    // Get all unique field names from the raw data (exactly as in Excel)
    const allFields = new Set();
    previewData.forEach(row => {
        Object.keys(row).forEach(field => {
            // Filter out internal system fields
            if (!field.startsWith('raw_')) {
                allFields.add(field);
            }
        });
    });
    const fieldNames = Array.from(allFields);
    
    // Create table headers using exact Excel column names
    previewTableHead.innerHTML = `
        <tr>
            ${fieldNames.map(field => `<th>${escapeHtml(field)}</th>`).join('')}
        </tr>
    `;
    
    // Create table rows showing all data exactly as in Excel
    previewTableBody.innerHTML = previewData.map(row => `
        <tr>
            ${fieldNames.map(field => {
                const value = row[field] || '';
                return `<td>${escapeHtml(value.toString())}</td>`;
            }).join('')}
        </tr>
    `).join('');
    
    document.getElementById('importPreview').style.display = 'block';
}

function confirmImport() {
    const targetEnvironment = document.getElementById('targetEnvironment').value;
    
    try {
        // Default import mode: Append new systems to existing data
        if (!mockData[targetEnvironment]) {
            mockData[targetEnvironment] = [];
        }
        
        // Import all systems and set their environment to the target environment
        const newSystems = importedData.map(system => ({
            ...system,
            environment: targetEnvironment  // Override environment with target
        }));
        
        console.log('Importing systems to', targetEnvironment, ':', newSystems);
        mockData[targetEnvironment].push(...newSystems);
        
        // Update allSystems array
        allSystems = [...(mockData.dev || []), ...(mockData.uat || []), ...(mockData.prod || [])];
        
        // Close modal and refresh display
        closeImportModal();
        
        // Switch to target environment
        document.getElementById('environment').value = targetEnvironment;
        filterByEnvironment();
        
        showNotification(`Successfully imported ${importedData.length} systems to ${targetEnvironment.toUpperCase()} environment!`, 'success');
        
    } catch (error) {
        console.error('Import error:', error);
        showNotification('Failed to import data. Please try again.', 'error');
    }
}

// Excel processing function
function processExcelData(workbook) {
    try {
        // Get worksheet names
        const sheetNames = workbook.SheetNames;
        
        if (sheetNames.length === 0) {
            showNotification('Excel file contains no worksheets.', 'error');
            return;
        }
        
        // Use first worksheet or look for a specific name
        let targetSheet = sheetNames[0];
        
        // Look for common worksheet names
        const preferredNames = ['systems', 'data', 'sheet1', 'third-party', 'thirdparty'];
        for (const preferred of preferredNames) {
            const foundSheet = sheetNames.find(name => 
                name.toLowerCase().includes(preferred.toLowerCase())
            );
            if (foundSheet) {
                targetSheet = foundSheet;
                break;
            }
        }
        
        const worksheet = workbook.Sheets[targetSheet];
        
        if (!worksheet) {
            showNotification('Failed to read Excel worksheet.', 'error');
            return;
        }
        
        // Convert worksheet to JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
            header: 1, // Use first row as header
            defval: '' // Default value for empty cells
        });
        
        if (jsonData.length < 2) {
            showNotification('Excel file must contain at least a header row and one data row.', 'error');
            return;
        }
        
        // Convert to object array
        const headers = jsonData[0];
        const dataObjects = [];
        
        for (let i = 1; i < jsonData.length; i++) {
            const row = jsonData[i];
            const obj = {};
            
            headers.forEach((header, index) => {
                obj[header] = row[index] || '';
            });
            
            // Skip empty rows
            if (Object.values(obj).some(value => value && value.toString().trim())) {
                dataObjects.push(obj);
            }
        }
        
        if (dataObjects.length === 0) {
            showNotification('No valid data found in Excel file.', 'error');
            return;
        }
        
        // Show Excel file info
        const worksheetInfo = sheetNames.length > 1 
            ? ` (Using worksheet: "${targetSheet}", ${sheetNames.length} sheets found)`
            : ` (Worksheet: "${targetSheet}")`;
        
        document.getElementById('fileType').textContent = `Excel${worksheetInfo}`;
        
        // Store raw Excel data for preview
        window.rawExcelData = dataObjects;
        
        // Process the data using Excel-specific validation for actual import
        importedData = validateAndNormalizeExcelData(dataObjects);
        
        if (importedData.length === 0) {
            showNotification('No valid systems found in the Excel file.', 'error');
            return;
        }
        
        showImportOptions();
        
    } catch (error) {
        console.error('Excel processing error:', error);
        showNotification('Failed to process Excel file. Please check the file format.', 'error');
    }
}

// Enhanced Excel validation with better field mapping
function validateAndNormalizeExcelData(data) {
    const validSystems = [];
    const requiredFields = ['name', 'endpoint', 'username', 'company'];
    
    data.forEach((item, index) => {
        const system = {};
        
        // More flexible field mapping for Excel files
        const fieldMappings = {
            'name': ['name', 'system name', 'service name', 'api name', 'application'],
            'endpoint': ['endpoint', 'url', 'api url', 'service url', 'address', 'host'],
            'username': ['username', 'user', 'login', 'account', 'user name'],
            'company': ['company', 'vendor', 'provider', 'organization', 'owner'],
            'external': ['external', 'is external', 'external system', 'third party'],
            'input_template': ['input template', 'input', 'request template', 'input format'],
            'output_template': ['output template', 'output', 'response template', 'output format'],
            'environment': ['environment', 'env', 'stage', 'tier']
        };
        
        // First, preserve ALL original fields from Excel
        Object.keys(item).forEach(key => {
            if (item[key] !== null && item[key] !== undefined && item[key] !== '') {
                system[key] = item[key].toString().trim();
            }
        });
        
        // Then, map fields with case-insensitive matching for standardization
        Object.keys(fieldMappings).forEach(standardField => {
            const possibleNames = fieldMappings[standardField];
            const itemKeys = Object.keys(item);
            
            for (const possibleName of possibleNames) {
                const foundKey = itemKeys.find(key => 
                    key.toLowerCase().trim() === possibleName.toLowerCase()
                );
                if (foundKey && item[foundKey]) {
                    system[standardField] = item[foundKey].toString().trim();
                    break;
                }
            }
        });
        
        // Check required fields
        const missingFields = requiredFields.filter(field => !system[field]);
        if (missingFields.length > 0) {
            console.warn(`Excel row ${index + 2}: Missing required fields: ${missingFields.join(', ')}`);
            return;
        }
        
        // Preserve raw template values for display (before any processing)
        if (system.input_template) {
            system.raw_input_template = system.input_template;
        }
        if (system.output_template) {
            system.raw_output_template = system.output_template;
        }
        
        // Set defaults
        system.id = system.id || Date.now() + Math.random();
        system.external = system.external || 'Y';
        system.environment = system.environment || 'dev';
        
        // Validate environment
        if (!['dev', 'uat', 'prod'].includes(system.environment.toLowerCase())) {
            system.environment = 'dev';
        } else {
            system.environment = system.environment.toLowerCase();
        }
        
        // Normalize external field
        if (system.external) {
            const ext = system.external.toLowerCase();
            system.external = (ext === 'yes' || ext === 'true' || ext === 'y' || ext === '1') ? 'Y' : 'N';
        }
        
        validSystems.push(system);
    });
    
    return validSystems;
}

// Pagination variables
let systemsCurrentPage = 1;
let systemsPerPage = 3; // Lowered to 3 to see pagination with current data
let serversCurrentPage = 1;
let serversPerPage = 3; // Lowered to 3 to see pagination with current data

// Store current filtered data for pagination
let currentSystemsData = [];
let currentServersData = [];

// Server Data Storage
let serverData = {
    "dev": [
        {
            "id": 1,
            "name": "TCDIUSW0",
            "details": "App Server",
            "owner": "Development Team",
            "shared": "Y",
            "contact": "dev-team@company.com, +1-555-0101",
            "environment": "dev"
        },
        {
            "id": 2,
            "name": "TCDIUSW1",
            "details": "App Server",
            "owner": "Development Team",
            "shared": "N",
            "contact": "dev-team@company.com, +1-555-0102",
            "environment": "dev"
        },
        {
            "id": 3,
            "name": "TCDIWSW0",
            "details": "Web Server",
            "owner": "Development Team",
            "shared": "Y",
            "contact": "dev-team@company.com, +1-555-0103",
            "environment": "dev"
        },
        {
            "id": 4,
            "name": "TCDIWSW1",
            "details": "Web Server",
            "owner": "Development Team",
            "shared": "Y",
            "contact": "dev-team@company.com, +1-555-0104",
            "environment": "dev"
        }
    ],
    "uat": [
        {
            "id": 5,
            "name": "TCIAUSW0",
            "details": "App Server",
            "owner": "QA Team",
            "shared": "Y",
            "contact": "qa-team@company.com, +1-555-0201",
            "environment": "uat"
        },
        {
            "id": 6,
            "name": "TCIAUSW1",
            "details": "App Server",
            "owner": "QA Team",
            "shared": "N",
            "contact": "qa-team@company.com, +1-555-0202",
            "environment": "uat"
        },
        {
            "id": 7,
            "name": "TCIAWSW0",
            "details": "Web Server",
            "owner": "QA Team",
            "shared": "Y",
            "contact": "qa-team@company.com, +1-555-0203",
            "environment": "uat"
        },
        {
            "id": 8,
            "name": "TCIAWSW1",
            "details": "Web Server",
            "owner": "QA Team",
            "shared": "Y",
            "contact": "qa-team@company.com, +1-555-0204",
            "environment": "uat"
        }
    ],
    "prod": [
        {
            "id": 9,
            "name": "TCPAUSW0",
            "details": "App Server",
            "owner": "Production Team",
            "shared": "Y",
            "contact": "prod-ops@company.com, +1-555-0301",
            "environment": "prod"
        },
        {
            "id": 10,
            "name": "TCPAUSW1",
            "details": "App Server",
            "owner": "Production Team",
            "shared": "N",
            "contact": "prod-ops@company.com, +1-555-0302",
            "environment": "prod"
        },
        {
            "id": 11,
            "name": "TCPAWSW0",
            "details": "Web Server",
            "owner": "Production Team",
            "shared": "Y",
            "contact": "prod-ops@company.com, +1-555-0303",
            "environment": "prod"
        },
        {
            "id": 12,
            "name": "TCPAWSW1",
            "details": "Web Server",
            "owner": "Production Team",
            "shared": "Y",
            "contact": "prod-ops@company.com, +1-555-0304",
            "environment": "prod"
        }
    ]
};

// Server Management Functions
function getAllServers() {
    let allServers = [];
    Object.keys(serverData).forEach(env => {
        allServers = allServers.concat(serverData[env]);
    });
    return allServers;
}

function getServersByEnvironment(environment) {
    return serverData[environment] || [];
}

function displayServers() {
    const currentEnv = document.getElementById('environment').value;
    const servers = getServersByEnvironment(currentEnv);
    
    // Store current servers data for pagination
    currentServersData = servers;
    
    // Show/hide action buttons based on user role
    const currentRole = sessionStorage.getItem('userRole');
    const isAdmin = currentRole === 'admin';
    
    const addServerBtn = document.getElementById('addServerBtn');
    const emptyStateAddBtn = document.getElementById('emptyStateAddServerBtn');
    const actionsHeader = document.getElementById('serverActionsHeader');
    
    if (isAdmin) {
        if (addServerBtn) addServerBtn.style.display = 'block';
        if (emptyStateAddBtn) emptyStateAddBtn.style.display = 'block';
        if (actionsHeader) actionsHeader.style.display = 'table-cell';
    } else {
        if (addServerBtn) addServerBtn.style.display = 'none';
        if (emptyStateAddBtn) emptyStateAddBtn.style.display = 'none';
        if (actionsHeader) actionsHeader.style.display = 'none';
    }
    
    if (servers.length === 0) {
        document.getElementById('serversTable').style.display = 'none';
        document.getElementById('serverEmptyState').style.display = 'block';
        document.getElementById('serversPagination').style.display = 'none';
        return;
    }
    
    document.getElementById('serversTable').style.display = 'table';
    document.getElementById('serverEmptyState').style.display = 'none';
    
    // Use pagination
    displayPaginatedServers(servers);
    updateServersPagination(servers.length);
}

function searchServers() {
    const searchTerm = document.getElementById('serverSearchInput').value.toLowerCase();
    const currentEnv = document.getElementById('environment').value;
    const servers = getServersByEnvironment(currentEnv);
    
    // Reset pagination when searching
    serversCurrentPage = 1;
    
    const filteredServers = servers.filter(server => 
        server.name.toLowerCase().includes(searchTerm) ||
        server.details.toLowerCase().includes(searchTerm) ||
        server.owner.toLowerCase().includes(searchTerm) ||
        server.contact.toLowerCase().includes(searchTerm)
    );
    
    // Store filtered data for pagination
    currentServersData = filteredServers;
    
    // Use pagination for search results
    displayPaginatedServers(filteredServers);
    updateServersPagination(filteredServers.length);
}

function displayFilteredServers(servers) {
    const tableBody = document.getElementById('serversTableBody');
    const emptyState = document.getElementById('serverEmptyState');
    const currentRole = sessionStorage.getItem('userRole');
    const isAdmin = currentRole === 'admin';
    
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    if (servers.length === 0) {
        document.getElementById('serversTable').style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    
    document.getElementById('serversTable').style.display = 'table';
    if (emptyState) emptyState.style.display = 'none';
    
    servers.forEach(server => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="system-name">${server.name}</div>
            </td>
            <td>
                <div class="system-url">${server.details}</div>
            </td>
            <td>
                <div class="system-username">${server.owner}</div>
            </td>
            <td>
                <span class="status-badge ${server.shared === 'Y' ? 'shared' : 'dedicated'}">${server.shared === 'Y' ? 'Shared' : 'Dedicated'}</span>
            </td>
            <td>
                <div class="contact-details">${server.contact}</div>
            </td>
            <td class="actions-cell" ${!isAdmin ? 'style="display: none;"' : ''}>
                <div class="action-buttons">
                    <button onclick="editServer(${server.id})" class="btn-edit" title="Edit Server">✏️</button>
                    <button onclick="deleteServer(${server.id})" class="btn-delete" title="Delete Server">🗑️</button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function sortServerTable(column) {
    const currentEnv = document.getElementById('environment').value;
    const servers = getServersByEnvironment(currentEnv);
    
    // Simple sort implementation
    servers.sort((a, b) => {
        const aValue = a[column] ? a[column].toString().toLowerCase() : '';
        const bValue = b[column] ? b[column].toString().toLowerCase() : '';
        return aValue.localeCompare(bValue);
    });
    
    displayFilteredServers(servers);
}

// Server Modal Functions
function showAddServerModal() {
    document.getElementById('addServerModal').style.display = 'block';
    document.getElementById('serverEnvironment').value = document.getElementById('environment').value;
}

function closeAddServerModal() {
    document.getElementById('addServerModal').style.display = 'none';
    document.getElementById('addServerForm').reset();
}

function addNewServer(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const newServer = {
        id: Date.now(),
        name: document.getElementById('serverName').value,
        details: document.getElementById('serverDetails').value,
        owner: document.getElementById('serverOwner').value,
        shared: document.getElementById('serverShared').value,
        contact: document.getElementById('serverContact').value,
        environment: document.getElementById('serverEnvironment').value
    };
    
    if (!serverData[newServer.environment]) {
        serverData[newServer.environment] = [];
    }
    
    serverData[newServer.environment].push(newServer);
    
    closeAddServerModal();
    displayServers();
    updateServerStats();
}

function editServer(serverId) {
    const allServers = getAllServers();
    const server = allServers.find(s => s.id === serverId);
    
    if (!server) return;
    
    document.getElementById('editServerId').value = server.id;
    document.getElementById('editServerName').value = server.name;
    document.getElementById('editServerDetails').value = server.details;
    document.getElementById('editServerOwner').value = server.owner;
    document.getElementById('editServerShared').value = server.shared;
    document.getElementById('editServerContact').value = server.contact;
    document.getElementById('editServerEnvironment').value = server.environment;
    
    document.getElementById('editServerModal').style.display = 'block';
}

function closeEditServerModal() {
    document.getElementById('editServerModal').style.display = 'none';
    document.getElementById('editServerForm').reset();
}

function updateServer(event) {
    event.preventDefault();
    
    const serverId = parseInt(document.getElementById('editServerId').value);
    const updatedServer = {
        id: serverId,
        name: document.getElementById('editServerName').value,
        details: document.getElementById('editServerDetails').value,
        owner: document.getElementById('editServerOwner').value,
        shared: document.getElementById('editServerShared').value,
        contact: document.getElementById('editServerContact').value,
        environment: document.getElementById('editServerEnvironment').value
    };
    
    // Find and update the server
    Object.keys(serverData).forEach(env => {
        const serverIndex = serverData[env].findIndex(s => s.id === serverId);
        if (serverIndex !== -1) {
            // Remove from old environment if environment changed
            if (env !== updatedServer.environment) {
                serverData[env].splice(serverIndex, 1);
                if (!serverData[updatedServer.environment]) {
                    serverData[updatedServer.environment] = [];
                }
                serverData[updatedServer.environment].push(updatedServer);
            } else {
                serverData[env][serverIndex] = updatedServer;
            }
        }
    });
    
    closeEditServerModal();
    displayServers();
    updateServerStats();
}

function deleteServer(serverId) {
    const allServers = getAllServers();
    const server = allServers.find(s => s.id === serverId);
    
    if (!server) return;
    
    document.getElementById('deleteServerName').textContent = server.name;
    document.getElementById('deleteServerDetails').textContent = server.details;
    
    // Store the server ID for deletion
    window.serverToDelete = serverId;
    
    document.getElementById('deleteServerConfirmModal').style.display = 'block';
}

function closeDeleteServerConfirmModal() {
    document.getElementById('deleteServerConfirmModal').style.display = 'none';
    window.serverToDelete = null;
}

function confirmDeleteServer() {
    const serverId = window.serverToDelete;
    if (!serverId) return;
    
    let deletedServerName = '';
    
    // Find and remove the server
    Object.keys(serverData).forEach(env => {
        const serverIndex = serverData[env].findIndex(s => s.id === serverId);
        if (serverIndex !== -1) {
            deletedServerName = serverData[env][serverIndex].name;
            serverData[env].splice(serverIndex, 1);
        }
    });
    
    closeDeleteServerConfirmModal();
    displayServers();
    updateServerStats();
}

function exportAllServers() {
    const currentEnv = document.getElementById('environment').value;
    const servers = getServersByEnvironment(currentEnv);
    
    let exportText = `Servers Export - Environment: ${currentEnv.toUpperCase()}\n`;
    exportText += `Generated: ${new Date().toLocaleString()}\n\n`;
    
    servers.forEach(server => {
        exportText += `Server Name: ${server.name}\n`;
        exportText += `Details: ${server.details}\n`;
        exportText += `Owner: ${server.owner}\n`;
        exportText += `Shared: ${server.shared === 'Y' ? 'Yes' : 'No'}\n`;
        exportText += `Contact: ${server.contact}\n`;
        exportText += `Environment: ${server.environment}\n`;
        exportText += '-'.repeat(50) + '\n';
    });
    
    // Copy to clipboard
    navigator.clipboard.writeText(exportText).then(() => {
        alert('Server list copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert('Failed to copy to clipboard. Please try again.');
    });
}

// Sidebar Navigation Functions
function showSection(sectionName) {
    // Remove active class from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Hide all sections
    document.querySelectorAll('.section-content').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected section and activate menu item
    if (sectionName === 'third-party') {
        document.getElementById('third-party-section').style.display = 'block';
        document.querySelector('[onclick="showSection(\'third-party\')"]').classList.add('active');
        document.getElementById('pageTitle').textContent = 'Third-Party Systems';
    } else if (sectionName === 'server-details') {
        document.getElementById('server-details-section').style.display = 'block';
        document.querySelector('[onclick="showSection(\'server-details\')"]').classList.add('active');
        document.getElementById('pageTitle').textContent = 'Server Details';
        displayServers();
        updateServerStats();
    }
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('open');
}

function updateServerStats() {
    const currentEnv = document.getElementById('environment').value;
    const servers = getServersByEnvironment(currentEnv);
    
    // Calculate server statistics
    const totalServers = servers.length;
    const sharedServers = servers.filter(server => server.shared === 'Y').length;
    const dedicatedServers = servers.filter(server => server.shared === 'N').length;
    
    // Update stat cards
    document.getElementById('totalServers').textContent = totalServers;
    document.getElementById('sharedServers').textContent = sharedServers;
    document.getElementById('dedicatedServers').textContent = dedicatedServers;
    document.getElementById('currentServerEnv').textContent = currentEnv.toUpperCase();
}



// Pagination Functions for Third-Party Systems
function changeSystemsPage(direction) {
    // Use stored current data instead of re-filtering
    const systems = currentSystemsData;
    const totalPages = Math.ceil(systems.length / systemsPerPage);
    
    console.log('Changing page:', { direction, currentPage: systemsCurrentPage, totalPages, systemsCount: systems.length });
    
    if (direction === 'prev' && systemsCurrentPage > 1) {
        systemsCurrentPage--;
    } else if (direction === 'next' && systemsCurrentPage < totalPages) {
        systemsCurrentPage++;
    }
    
    console.log('New page:', systemsCurrentPage);
    displayPaginatedSystems(systems);
    updateSystemsPagination(systems.length);
}

function goToSystemsPage(pageNum) {
    systemsCurrentPage = pageNum;
    // Use stored current data
    const systems = currentSystemsData;
    console.log('Going to page:', pageNum, 'systems:', systems.length);
    displayPaginatedSystems(systems);
    updateSystemsPagination(systems.length);
}

function displayPaginatedSystems(systems) {
    const startIndex = (systemsCurrentPage - 1) * systemsPerPage;
    const endIndex = startIndex + systemsPerPage;
    const paginatedSystems = systems.slice(startIndex, endIndex);
    
    // Use existing display logic but with paginated data
    displayFilteredSystems(paginatedSystems);
}

// Display filtered/paginated systems in the table
function displayFilteredSystems(systems) {
    const tableBody = document.getElementById('systemsTableBody');
    const isAdmin = sessionStorage.getItem('userRole') === 'admin';
    
    if (!tableBody) return;
    
    tableBody.innerHTML = systems.map(system => {
        // Check if this system has raw template data (from Excel import)
        let inputData, outputData;
        if (system.raw_input_template || system.raw_output_template) {
            // Use raw values for imported data
            inputData = system.raw_input_template || system.input_template || 'No input specified';
            outputData = system.raw_output_template || system.output_template || 'No output specified';
        } else {
            // Use template lookup for manually added systems
            inputData = getTemplateData(system.input_template);
            outputData = getTemplateData(system.output_template);
        }
        
        const inputPreview = formatContentPreview(inputData, 'input', system.id);
        const outputPreview = formatContentPreview(outputData, 'output', system.id);
        
        // Generate actions based on user role
        const actionsHtml = isAdmin ? `
            <td class="table-actions">
                <button class="btn-small btn-edit" onclick="editSystem(${system.id})" title="Edit System">✏️</button>
                <button class="btn-small btn-delete" onclick="deleteSystem(${system.id})" title="Delete System">🗑️</button>
                <button class="btn-small btn-export" onclick="exportSystem(${system.id})" title="Export as Text File">📥</button>
            </td>
        ` : `
            <td class="table-actions">
                <button class="btn-small btn-export" onclick="exportSystem(${system.id})" title="Export as Text File">📥</button>
            </td>
        `;
        
        return `
            <tr>
                <td class="table-cell-name">${escapeHtml(system.name)}</td>
                <td><a href="${escapeHtml(system.endpoint)}" target="_blank" class="table-cell-url">${escapeHtml(system.endpoint)}</a></td>
                <td class="table-cell-content">${escapeHtml(system.username)}</td>
                <td class="table-cell-content">${escapeHtml(system.company)}</td>
                <td class="table-cell-content">${inputPreview}</td>
                <td class="table-cell-content">${outputPreview}</td>
                ${actionsHtml}
            </tr>
        `;
    }).join('');
}

function updateSystemsPagination(totalRecords) {
    const totalPages = Math.ceil(totalRecords / systemsPerPage);
    const paginationContainer = document.getElementById('systemsPagination');
    const pageInfo = document.getElementById('systemsPageInfo');
    const pageNumbers = document.getElementById('systemsPageNumbers');
    const prevBtn = document.getElementById('systemsPrevBtn');
    const nextBtn = document.getElementById('systemsNextBtn');
    
    console.log('Updating pagination:', { totalRecords, systemsPerPage, shouldShow: totalRecords > systemsPerPage });
    // Force show pagination for testing
    if (totalRecords > 0) {
        paginationContainer.style.display = 'flex';
        
        // Update page info
        const startRecord = (systemsCurrentPage - 1) * systemsPerPage + 1;
        const endRecord = Math.min(systemsCurrentPage * systemsPerPage, totalRecords);
        pageInfo.textContent = `Showing ${startRecord}-${endRecord} of ${totalRecords} records`;
        
        // Update page numbers
        pageNumbers.innerHTML = '';
        const startPage = Math.max(1, systemsCurrentPage - 2);
        const endPage = Math.min(totalPages, systemsCurrentPage + 2);
        
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('div');
            pageBtn.className = `page-number ${i === systemsCurrentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.onclick = () => goToSystemsPage(i);
            pageNumbers.appendChild(pageBtn);
        }
        
        // Update prev/next buttons
        prevBtn.disabled = systemsCurrentPage === 1;
        nextBtn.disabled = systemsCurrentPage === totalPages;
    } else {
        paginationContainer.style.display = 'none';
    }
}

// Pagination Functions for Servers
function changeServersPage(direction) {
    // Use stored current data
    const servers = currentServersData;
    const totalPages = Math.ceil(servers.length / serversPerPage);
    
    console.log('Changing server page:', { direction, currentPage: serversCurrentPage, totalPages, serversCount: servers.length });
    
    if (direction === 'prev' && serversCurrentPage > 1) {
        serversCurrentPage--;
    } else if (direction === 'next' && serversCurrentPage < totalPages) {
        serversCurrentPage++;
    }
    
    console.log('New server page:', serversCurrentPage);
    displayPaginatedServers(servers);
    updateServersPagination(servers.length);
}

function goToServersPage(pageNum) {
    serversCurrentPage = pageNum;
    // Use stored current data
    const servers = currentServersData;
    console.log('Going to server page:', pageNum, 'servers:', servers.length);
    displayPaginatedServers(servers);
    updateServersPagination(servers.length);
}

function displayPaginatedServers(servers) {
    const startIndex = (serversCurrentPage - 1) * serversPerPage;
    const endIndex = startIndex + serversPerPage;
    const paginatedServers = servers.slice(startIndex, endIndex);
    
    // Use existing display logic but with paginated data
    displayFilteredServers(paginatedServers);
}

function updateServersPagination(totalRecords) {
    const totalPages = Math.ceil(totalRecords / serversPerPage);
    const paginationContainer = document.getElementById('serversPagination');
    const pageInfo = document.getElementById('serversPageInfo');
    const pageNumbers = document.getElementById('serversPageNumbers');
    const prevBtn = document.getElementById('serversPrevBtn');
    const nextBtn = document.getElementById('serversNextBtn');
    
    console.log('Updating server pagination:', { totalRecords, serversPerPage, shouldShow: totalRecords > serversPerPage });
    // Force show pagination for testing  
    if (totalRecords > 0) {
        paginationContainer.style.display = 'flex';
        
        // Update page info
        const startRecord = (serversCurrentPage - 1) * serversPerPage + 1;
        const endRecord = Math.min(serversCurrentPage * serversPerPage, totalRecords);
        pageInfo.textContent = `Showing ${startRecord}-${endRecord} of ${totalRecords} records`;
        
        // Update page numbers
        pageNumbers.innerHTML = '';
        const startPage = Math.max(1, serversCurrentPage - 2);
        const endPage = Math.min(totalPages, serversCurrentPage + 2);
        
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('div');
            pageBtn.className = `page-number ${i === serversCurrentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.onclick = () => goToServersPage(i);
            pageNumbers.appendChild(pageBtn);
        }
        
        // Update prev/next buttons
        prevBtn.disabled = serversCurrentPage === 1;
        nextBtn.disabled = serversCurrentPage === totalPages;
    } else {
        paginationContainer.style.display = 'none';
    }
}

// Initialize sidebar functionality when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize with third-party section active (default)
    showSection('third-party');
    
    // Update environment filter change to refresh server stats if on server details page
    const originalFilterFunction = window.filterByEnvironment;
    window.filterByEnvironment = function() {
        if (originalFilterFunction) {
            originalFilterFunction();
        }
        
        // Reset pagination when changing environments
        systemsCurrentPage = 1;
        serversCurrentPage = 1;
        
        // If on server details page, update stats and display
        const serverSection = document.getElementById('server-details-section');
        if (serverSection && serverSection.style.display !== 'none') {
            displayServers();
            updateServerStats();
        }
    };
});