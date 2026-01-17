// Dummy data for products
const products = [
  {
      id: 1,
      name: "Eco-Friendly Laptop",
      category: "electronics",
      producer: "TechGreen Inc.",
      status: "published",
      declaredDate: "2023-01-15",
      updatedDate: "2023-03-22",
      evidenceCount: 12,
      description: "A laptop with declared sustainable materials and energy efficiency features."
  },
  {
      id: 2,
      name: "Organic Cotton T-Shirt",
      category: "textiles",
      producer: "NaturalWear Co.",
      status: "submitted",
      declaredDate: "2023-02-10",
      updatedDate: "2023-04-05",
      evidenceCount: 8,
      description: "T-shirt made with declared organic cotton and natural dyes."
  },
  {
      id: 3,
      name: "Bamboo Desk",
      category: "furniture",
      producer: "Sustainable Workspaces",
      status: "draft",
      declaredDate: "2023-03-05",
      updatedDate: "2023-03-18",
      evidenceCount: 5,
      description: "Office desk with declared bamboo materials and non-toxic finishes."
  },
  {
      id: 4,
      name: "Recycled Packaging Material",
      category: "packaging",
      producer: "EcoPack Solutions",
      status: "published",
      declaredDate: "2023-01-28",
      updatedDate: "2023-04-12",
      evidenceCount: 15,
      description: "Packaging material with declared post-consumer recycled content."
  },
  {
      id: 5,
      name: "Energy-Efficient Monitor",
      category: "electronics",
      producer: "DisplayTech Ltd.",
      status: "submitted",
      declaredDate: "2023-02-22",
      updatedDate: "2023-04-01",
      evidenceCount: 10,
      description: "Computer monitor with declared energy efficiency and reduced hazardous substances."
  },
  {
      id: 6,
      name: "Wool Sweater",
      category: "textiles",
      producer: "Heritage Knits",
      status: "published",
      declaredDate: "2023-01-10",
      updatedDate: "2023-03-30",
      evidenceCount: 7,
      description: "Sweater made with declared ethically sourced wool and natural fibers."
  }
];

// Dummy data for version history
const versionHistory = [
  {
      version: "2.1",
      date: "March 22, 2023",
      changes: "Added energy consumption test reports",
      declaredBy: "TechGreen Inc.",
      evidenceItems: 12
  },
  {
      version: "2.0",
      date: "February 15, 2023",
      changes: "Updated material composition details",
      declaredBy: "TechGreen Inc.",
      evidenceItems: 9
  },
  {
      version: "1.0",
      date: "January 15, 2023",
      changes: "Initial product disclosure",
      declaredBy: "TechGreen Inc.",
      evidenceItems: 7
  }
];

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // DOM elements
  const productListPage = document.getElementById('product-list-page');
  const productDetailPage = document.getElementById('product-detail-page');
  const productsContainer = document.getElementById('products-container');
  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const statusFilter = document.getElementById('status-filter');
  const sortSelect = document.getElementById('sort-select');
  const clearSearchBtn = document.getElementById('clear-search');
  const backToListBtn = document.getElementById('back-to-list');
  const activeFiltersContainer = document.getElementById('active-filters');
  const detailTitle = document.getElementById('detail-title');
  const detailProducer = document.getElementById('detail-producer');
  const detailStatus = document.getElementById('detail-status');
  const detailDeclaredDate = document.getElementById('detail-declared-date');
  const detailUpdatedDate = document.getElementById('detail-updated-date');
  const detailEvidenceCount = document.getElementById('detail-evidence-count');
  const detailCategory = document.getElementById('detail-category');
  const versionHistoryContainer = document.getElementById('version-history');
  const navLinks = document.querySelectorAll('.nav-link');

  // State management
  let currentFilters = {
      search: '',
      category: 'all',
      status: 'all',
      sort: 'name-asc'
  };

  // Format date for display
  function formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('en-US', options);
  }

  // Generate empty state
  function renderEmptyState() {
      return `
          <div class="empty-state">
              <div class="empty-state-icon">
                  <i class="fas fa-search"></i>
              </div>
              <h3 class="empty-state-title">No products found</h3>
              <p class="empty-state-description">
                  No products match your current search criteria. Try adjusting your filters or search term.
              </p>
              <button class="view-details-btn" id="clear-all-filters">
                  Clear all filters
              </button>
          </div>
      `;
  }

  // Update active filters display
  function updateActiveFilters() {
      activeFiltersContainer.innerHTML = '';

      if (currentFilters.search) {
          const chip = document.createElement('div');
          chip.className = 'filter-chip';
          chip.innerHTML = `
              Search: "${currentFilters.search}"
              <button class="filter-chip-remove" data-type="search" aria-label="Remove search filter">
                  <i class="fas fa-times"></i>
              </button>
          `;
          activeFiltersContainer.appendChild(chip);
      }

      if (currentFilters.category !== 'all') {
          const chip = document.createElement('div');
          chip.className = 'filter-chip';
          chip.innerHTML = `
              Category: ${currentFilters.category.charAt(0).toUpperCase() + currentFilters.category.slice(1)}
              <button class="filter-chip-remove" data-type="category" aria-label="Remove category filter">
                  <i class="fas fa-times"></i>
              </button>
          `;
          activeFiltersContainer.appendChild(chip);
      }

      if (currentFilters.status !== 'all') {
          const chip = document.createElement('div');
          chip.className = 'filter-chip';
          chip.innerHTML = `
              Status: ${currentFilters.status.charAt(0).toUpperCase() + currentFilters.status.slice(1)}
              <button class="filter-chip-remove" data-type="status" aria-label="Remove status filter">
                  <i class="fas fa-times"></i>
              </button>
          `;
          activeFiltersContainer.appendChild(chip);
      }

      // Add event listeners to remove buttons
      document.querySelectorAll('.filter-chip-remove').forEach(button => {
          button.addEventListener('click', function() {
              const filterType = this.getAttribute('data-type');
              removeFilter(filterType);
          });
      });
  }

  // Remove specific filter
  function removeFilter(filterType) {
      switch(filterType) {
          case 'search':
              searchInput.value = '';
              currentFilters.search = '';
              break;
          case 'category':
              categoryFilter.value = 'all';
              currentFilters.category = 'all';
              break;
          case 'status':
              statusFilter.value = 'all';
              currentFilters.status = 'all';
              break;
      }
      updateActiveFilters();
      filterAndSortProducts();
  }

  // Generate product cards - UPDATED FOR CONSISTENT LAYOUT
  function renderProducts(productsToRender) {
      productsContainer.innerHTML = '';

      if (productsToRender.length === 0) {
          productsContainer.innerHTML = renderEmptyState();

          // Add event listener to clear all filters button
          const clearAllBtn = document.getElementById('clear-all-filters');
          if (clearAllBtn) {
              clearAllBtn.addEventListener('click', clearAllFilters);
          }
          return;
      }

      productsToRender.forEach((product) => {
          const productCard = document.createElement('div');
          productCard.className = 'product-card';
          productCard.setAttribute('data-id', product.id);
          productCard.setAttribute('tabindex', '0');

          const statusClass = `status-${product.status}`;
          const statusText = product.status.charAt(0).toUpperCase() + product.status.slice(1);
          const formattedDate = formatDate(product.updatedDate);
          const categoryText = product.category.charAt(0).toUpperCase() + product.category.slice(1);

          // Consistent layout for all cards
          productCard.innerHTML = `
              <div class="product-card-header">
                  <div>
                      <h3 class="product-name">${product.name}</h3>
                      <div class="producer-info">
                          <i class="fas fa-building"></i>
                          <span class="producer-name">Declared by ${product.producer}</span>
                      </div>
                  </div>
                  <div class="status-container">
                      <div class="status-badge ${statusClass}">${statusText}</div>
                  </div>
              </div>

              <div class="product-meta-row">
                  <span class="product-category">${categoryText}</span>
                  <span class="product-timestamp">
                      <i class="far fa-calendar"></i> Updated ${formattedDate}
                  </span>
              </div>

              <p class="product-description">${product.description}</p>

              <div class="compliance-note">
                  <i class="fas fa-file-contract"></i>
                  Includes ${product.evidenceCount} supporting documents provided by producer
              </div>

              <div class="product-footer">
                  <span class="product-evidence">
                      <i class="far fa-file"></i> ${product.evidenceCount} evidence items
                  </span>
                  <button class="view-details-btn view-details" data-id="${product.id}" tabindex="-1">
                      View Details <i class="fas fa-arrow-right"></i>
                  </button>
              </div>
          `;

          // Add click event listener to the card
          productCard.addEventListener('click', function() {
              showProductDetail(product.id);
          });

          // Add keyboard event listener
          productCard.addEventListener('keydown', function(e) {
              if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  showProductDetail(product.id);
              }
          });

          productsContainer.appendChild(productCard);
      });

      // Add event listeners to view details buttons
      document.querySelectorAll('.view-details').forEach(button => {
          button.addEventListener('click', function(e) {
              e.stopPropagation();
              const productId = parseInt(this.getAttribute('data-id'));
              showProductDetail(productId);
          });
      });
  }

  // Filter and sort products
  function filterAndSortProducts() {
      let filteredProducts = [...products];

      // Apply search filter
      const searchTerm = currentFilters.search.toLowerCase();
      if (searchTerm) {
          filteredProducts = filteredProducts.filter(product =>
              product.name.toLowerCase().includes(searchTerm) ||
              product.producer.toLowerCase().includes(searchTerm) ||
              product.description.toLowerCase().includes(searchTerm)
          );
      }

      // Apply category filter
      const selectedCategory = currentFilters.category;
      if (selectedCategory !== 'all') {
          filteredProducts = filteredProducts.filter(product =>
              product.category === selectedCategory
          );
      }

      // Apply status filter
      const selectedStatus = currentFilters.status;
      if (selectedStatus !== 'all') {
          filteredProducts = filteredProducts.filter(product =>
              product.status === selectedStatus
          );
      }

      // Apply sorting
      const sortOption = currentFilters.sort;
      switch(sortOption) {
          case 'name-asc':
              filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
              break;
          case 'name-desc':
              filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
              break;
          case 'date-new':
              filteredProducts.sort((a, b) => new Date(b.updatedDate) - new Date(a.updatedDate));
              break;
          case 'date-old':
              filteredProducts.sort((a, b) => new Date(a.updatedDate) - new Date(b.updatedDate));
              break;
      }

      renderProducts(filteredProducts);
  }

  // Show product detail page
  function showProductDetail(productId) {
      const product = products.find(p => p.id === productId);
      if (!product) return;

      // Show detail page
      productDetailPage.classList.remove('hidden');
      productListPage.classList.add('hidden');

      // Update product detail page
      detailTitle.textContent = product.name;
      detailProducer.textContent = product.producer;
      detailStatus.textContent = product.status.charAt(0).toUpperCase() + product.status.slice(1);
      detailStatus.className = `status-badge status-${product.status}`;
      detailDeclaredDate.textContent = formatDate(product.declaredDate);
      detailUpdatedDate.textContent = formatDate(product.updatedDate);
      detailEvidenceCount.textContent = `${product.evidenceCount} documents`;
      detailCategory.textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);

      // Generate version history
      versionHistoryContainer.innerHTML = '';
      versionHistory.forEach((version, index) => {
          const versionItem = document.createElement('div');
          versionItem.className = `timeline-item ${index === 0 ? 'current' : ''}`;

          versionItem.innerHTML = `
              <div class="timeline-marker">
                  <div class="marker-dot"></div>
              </div>
              <div class="version-header">
                  <span class="version-tag">Version ${version.version}</span>
                  <span class="version-date">${version.date}</span>
              </div>
              <div class="version-details">
                  <div class="detail-row">
                      <span class="detail-label">Changes</span>
                      <span class="detail-value">${version.changes}</span>
                  </div>
                  <div class="detail-row">
                      <span class="detail-label">Declared By</span>
                      <span class="detail-value">${version.declaredBy}</span>
                  </div>
                  <div class="detail-row">
                      <span class="detail-label">Evidence</span>
                      <span class="detail-value">${version.evidenceItems} items</span>
                  </div>
              </div>
          `;

          versionHistoryContainer.appendChild(versionItem);
      });

      // Focus back button for keyboard navigation
      backToListBtn.focus();

      // Update navigation
      navLinks.forEach(link => link.classList.remove('active'));
  }

  // Show product list page
  function showProductList() {
      productListPage.classList.remove('hidden');
      productDetailPage.classList.add('hidden');

      // Update navigation
      navLinks.forEach(link => {
          if (link.getAttribute('data-page') === 'product-list') {
              link.classList.add('active');
          }
      });

      // Focus search input
      searchInput.focus();
  }

  // Clear search
  function clearSearch() {
      searchInput.value = '';
      currentFilters.search = '';
      updateActiveFilters();
      filterAndSortProducts();
      searchInput.focus();
  }

  // Clear all filters
  function clearAllFilters() {
      searchInput.value = '';
      categoryFilter.value = 'all';
      statusFilter.value = 'all';
      sortSelect.value = 'name-asc';

      currentFilters = {
          search: '',
          category: 'all',
          status: 'all',
          sort: 'name-asc'
      };

      updateActiveFilters();
      filterAndSortProducts();
      searchInput.focus();
  }

  // Update filters from UI
  function updateFilters() {
      currentFilters = {
          search: searchInput.value.trim(),
          category: categoryFilter.value,
          status: statusFilter.value,
          sort: sortSelect.value
      };

      updateActiveFilters();
      filterAndSortProducts();
  }

  // Initialize the application
  function init() {
      // Set initial state
      updateActiveFilters();

      // Initial render
      filterAndSortProducts();

      // Event listeners for filtering and sorting
      searchInput.addEventListener('input', function() {
          currentFilters.search = this.value.trim();
          updateActiveFilters();
          filterAndSortProducts();
      });

      categoryFilter.addEventListener('change', function() {
          currentFilters.category = this.value;
          updateActiveFilters();
          filterAndSortProducts();
      });

      statusFilter.addEventListener('change', function() {
          currentFilters.status = this.value;
          updateActiveFilters();
          filterAndSortProducts();
      });

      sortSelect.addEventListener('change', function() {
          currentFilters.sort = this.value;
          filterAndSortProducts();
      });

      // Event listeners for clear buttons
      clearSearchBtn.addEventListener('click', clearSearch);

      // Event listener for back button
      backToListBtn.addEventListener('click', showProductList);

      // Event listeners for navigation
      navLinks.forEach(link => {
          link.addEventListener('click', function(e) {
              e.preventDefault();
              const page = this.getAttribute('data-page');

              if (page === 'product-list') {
                  showProductList();
              } else {
                  // For demo purposes, just show an alert for other pages
                  alert(`This ${page} page is for demonstration purposes only. In a full implementation, this would navigate to the ${page} section.`);
              }

              // Update active state
              navLinks.forEach(l => l.classList.remove('active'));
              this.classList.add('active');
          });
      });

      // Add keyboard navigation support
      document.addEventListener('keydown', function(e) {
          // Escape key goes back to list from detail page
          if (e.key === 'Escape' && !productDetailPage.classList.contains('hidden')) {
              showProductList();
          }
      });

      // Focus search input on page load
      searchInput.focus();
  }

  // Initialize the app
  init();
});
