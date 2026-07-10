document.addEventListener("DOMContentLoaded", () => {

    // Header scroll effect
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 100);
        });
    }

    // Mobile navigation
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileNavClose = document.getElementById('mobileNavClose');

    if (menuToggle && mobileNav) {
        const toggleNav = (open) => {
            mobileNav.classList.toggle('active', open);
            mobileOverlay.classList.toggle('active', open);
            document.body.style.overflow = open ? 'hidden' : '';
        };
        menuToggle.addEventListener('click', () => toggleNav(true));
        if (mobileNavClose) mobileNavClose.addEventListener('click', () => toggleNav(false));
        if (mobileOverlay) mobileOverlay.addEventListener('click', () => toggleNav(false));
    }

    // Hero Slideshow
    const slides = document.querySelectorAll('.hero-slide');
    const heroTitle = document.getElementById('heroTitle');
    const heroPrice = document.getElementById('heroPrice');
    if (slides.length > 0 && heroTitle) {
        let currentSlide = 0;
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            heroTitle.style.opacity = '0';
            heroPrice.style.opacity = '0';
            setTimeout(() => {
                heroTitle.textContent = slides[currentSlide].dataset.title;
                heroPrice.textContent = slides[currentSlide].dataset.price;
                heroTitle.style.opacity = '1';
                heroPrice.style.opacity = '1';
            }, 500);
            slides[currentSlide].classList.add('active');
        }, 4000);
    }

    // Collection Filter, Soft & Search Logic Collection
    const grid = document.querySelector(".bridal-grid");
    const sortSelect = document.getElementById("sortSelect");
    const showSelect = document.getElementById("showSelect");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const suggestionsBox = document.getElementById("searchSuggestions");

    if (grid && sortSelect && showSelect && searchInput) {
        // Capture the items once when the page loads
        const featuredOrder = Array.from(grid.querySelectorAll(".bridal-item"));

        const applyFilters = () => {
            // Start Fade Out animation
            featuredOrder.forEach(item => item.classList.add('is-sorting'));

            setTimeout(() => {
                let itemsArray = [...featuredOrder];
                const searchTerm = searchInput.value.toLowerCase().trim();
                const sortVal = sortSelect.value;
                const showVal = showSelect.value;

                // Search Filtering
                if (searchTerm !== "") {
                    itemsArray = itemsArray.filter(item => 
                        item.dataset.name.toLowerCase().includes(searchTerm)
                    );
                }

                // Sorting
                if (sortVal === "price-low") {
                    itemsArray.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
                } else if (sortVal === "price-high") {
                    itemsArray.sort((a, b) => parseFloat(b.dataset.price) - parseFloat(a.dataset.price));
                } else if (sortVal === "name-asc") {
                    itemsArray.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
                } else if (sortVal === "name-desc") {
                    itemsArray.sort((a, b) => b.dataset.name.localeCompare(a.dataset.name));
                }

                // Show Limit
                const limit = showVal === "all" ? itemsArray.length : parseInt(showVal);

                // Render
                grid.innerHTML = "";
                if (itemsArray.length === 0) {
                    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 50px; font-family: 'DM Sans'; color: #888;">No items found matching "${searchTerm}"</p>`;
                } else {
                    itemsArray.forEach((item, index) => {
                        if (index < limit) {
                            item.style.display = ""; 
                            grid.appendChild(item);
                        }
                    });
                }

                // Fade In Animation
                requestAnimationFrame(() => {
                    void grid.offsetWidth;
                    featuredOrder.forEach(item => item.classList.remove('is-sorting'));
                });
            }, 300); 
        };

        // Live Suggestion Logic
        searchInput.addEventListener("input", () => {
            const term = searchInput.value.toLowerCase().trim();
            suggestionsBox.innerHTML = ""; 

            if (term.length < 1) {
                suggestionsBox.style.display = "none";
                return;
            }

            const matches = featuredOrder.filter(item => 
                item.dataset.name.toLowerCase().includes(term)
            ).slice(0, 5);

            if (matches.length > 0) {
                matches.forEach(item => {
                    const name = item.dataset.name;
                    const imgSrc = item.querySelector("img").src;

                    const div = document.createElement("div");
                    div.className = "suggestion-item";
                    div.innerHTML = `
                        <img src="${imgSrc}" alt="${name}">
                        <span>${name}</span>
                    `;

                    div.addEventListener("click", () => {
                        searchInput.value = name;
                        suggestionsBox.style.display = "none";
                        applyFilters(); 
                    });

                    suggestionsBox.appendChild(div);
                });
                suggestionsBox.style.display = "block";
            } else {
                suggestionsBox.style.display = "none";
            }
        });

        // Event Listeners for main search/sort
        sortSelect.addEventListener("change", applyFilters);
        showSelect.addEventListener("change", applyFilters);
        if (searchButton) searchButton.addEventListener("click", applyFilters);
        
        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                suggestionsBox.style.display = "none";
                applyFilters();
            }
        });

        // Hide suggestions when clicking outside
        document.addEventListener("click", (e) => {
            if (!e.target.closest(".search-wrapper")) {
                suggestionsBox.style.display = "none";
            }
        });

        // Run on load
        applyFilters();
    }
    
    document.addEventListener('DOMContentLoaded', () => {
        const searchInput = document.getElementById('searchInput');
        const sortSelect = document.getElementById('sortSelect');
        const showSelect = document.getElementById('showSelect');
        const productGrid = document.querySelector('.bridal-grid');
        const products = Array.from(document.querySelectorAll('.bridal-item'));

        // Search Logic
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            products.forEach(item => {
                const name = item.getAttribute('data-name').toLowerCase();
                item.style.display = name.includes(term) ? 'block' : 'none';
            });
        });

        // Sorting Logic
        sortSelect.addEventListener('change', () => {
            const val = sortSelect.value;
            let sorted = [...products];

            if (val === 'price-low') {
                sorted.sort((a, b) => a.dataset.price - b.dataset.price);
            } else if (val === 'price-high') {
                sorted.sort((a, b) => b.dataset.price - a.dataset.price);
            } else if (val === 'name-asc') {
                sorted.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
            }

            productGrid.innerHTML = '';
            sorted.forEach(el => productGrid.appendChild(el));
        });

        // Show Limit Logic
        showSelect.addEventListener('change', () => {
            const limit = showSelect.value;
            products.forEach((item, index) => {
                if (limit === 'all' || index < parseInt(limit)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    document.getElementById('appointmentForm').addEventListener('submit', function(e) {
        e.preventDefault(); 

        const form = this;
        const formWrapper = form.parentElement;
        
        // Generate a unique reference code
        const refId = "MAP-" + Math.floor(1000 + Math.random() * 9000);

        const successMessage = `
            <div class="success-message" style="text-align: center; padding: 40px 0; animation: fadeIn 0.8s ease forwards;">
                <h3 class="form-title" style="margin-bottom: 15px; font-family: 'Cormorant Garamond', serif; font-size: 32px;">Request Received</h3>
                
                <p class="text-body" style="font-size: 16px; margin-bottom: 25px; max-width: 350px; margin-left: auto; margin-right: auto;">
                    Thank you for choosing MAISON Auréa Prestige. One of our specialists will contact you shortly to confirm your visit.
                </p>

                <div style="margin-bottom: 40px; padding: 20px; border-top: 1px solid #f2f2f2; border-bottom: 1px solid #f2f2f2; display: inline-block; min-width: 200px;">
                    <p class="text-label" style="font-size: 11px; margin-bottom: 8px; color: #c9a46b; text-transform: uppercase; letter-spacing: 2px;">Reference Number</p>
                    <p style="font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 18px; letter-spacing: 1px; color: #1a1a1a;">${refId}</p>
                </div>

                <div style="display: block;">
                    <button onclick="location.reload()" class="form-submit" style="display: inline-block; width: auto; padding: 15px 40px; cursor: pointer;">
                        Send Another Request
                    </button>
                </div>
            </div>
        `;

        // Smooth transition
        form.style.opacity = '0';
        form.style.transition = 'opacity 0.4s ease';

        setTimeout(() => {
            formWrapper.innerHTML = successMessage;
        }, 400);
    });
});
