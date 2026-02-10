// GALLERY OF WORKS - WITH YOUR EXACT IMAGES FROM gallery.html

// Mobile Menu
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const spans = navToggle.querySelectorAll('span');
        
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
            const category = item.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                item.classList.remove('hidden');
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.classList.add('hidden');
                }, 300);
            }
        });
    });
});

// PROJECT DATA - ALL 34 PROJECTS WITH YOUR EXACT IMAGE PATHS
const projectData = {
    // ========== LOGOS (7) ==========
    logo1: {
        title: "Le Fiesta Food Logo",
        category: "Logo Design",
        year: "2025",
        client: "Le Fiesta Food",
        image: "Images/1Le-Fiesta.png",
        description: "Designed a vibrant and modern logo for Le Fiesta Food that captures the essence of festive dining and authentic flavors. The logo combines bold typography with playful elements that reflect the brand's energetic personality while maintaining professional sophistication across all applications.",
        tags: ["Logo Design", "Brand Identity", "Typography", "Food Industry", "Modern Design"]
    },
    logo2: {
        title: "Afina Logo",
        category: "Logo Design",
        year: "2025",
        client: "Afina",
        image: "Images/1Afina.png",
        description: "Created a professional corporate logo for Afina that emphasizes trust, reliability, and modern business values. The clean design works seamlessly across all mediums from digital to print, reflecting the company's commitment to excellence and innovation.",
        tags: ["Logo Design", "Corporate Branding", "Professional", "Minimalist", "Versatile"]
    },
    logo3: {
        title: "GoTaxi Logo",
        category: "Logo Design",
        year: "2025",
        client: "GoTaxi",
        image: "Images/1GoTaxi-Png-1.png",
        description: "Developed a dynamic and modern logo for GoTaxi transportation service that conveys speed, reliability, and innovation. The design incorporates movement and technology elements that resonate with modern urban transportation needs.",
        tags: ["Logo Design", "Transportation", "Modern", "Dynamic", "Tech-Focused"]
    },
    logo4: {
        title: "Plotty Logo",
        category: "Logo Design",
        year: "2026",
        client: "Plotty",
        image: "Images/1Plotty.png",
        description: "Crafted a sophisticated logo for Plotty that balances elegance with contemporary design principles. The logo reflects the brand's commitment to quality and professional excellence while maintaining modern appeal and versatility.",
        tags: ["Logo Design", "Elegant", "Professional", "Contemporary", "Sophisticated"]
    },
    logo5: {
        title: "Sisma Logo",
        category: "Logo Design",
        year: "2024",
        client: "Sisma",
        image: "Images/1Sisma.png",
        description: "Designed a memorable and distinctive logo for Sisma that stands out in the market while maintaining timeless appeal. The design successfully communicates the brand's unique value proposition and creates instant recognition.",
        tags: ["Logo Design", "Distinctive", "Memorable", "Timeless", "Brand Identity"]
    },
    logo6: {
        title: "Shola International Logo",
        category: "Logo Design",
        year: "2022",
        client: "Shola International",
        image: "Images/1Shola.png",
        description: "Created a versatile logo design for Shola International that adapts beautifully across different applications and platforms. The design balances creativity with commercial viability and global appeal.",
        tags: ["Logo Design", "Versatile", "Creative", "International", "Professional"]
    },
    logo7: {
        title: "Waakye Wura Logo",
        category: "Logo Design",
        year: "2026",
        client: "Waakye Wura",
        image: "Images/1Waakye-Wura.png",
        description: "Developed an innovative logo design for Waakye Wura that celebrates Ghanaian cuisine while maintaining modern appeal. The design successfully differentiates the brand through unique visual language and cultural authenticity.",
        tags: ["Logo Design", "Cultural", "Food Brand", "Authentic", "Modern"]
    },

    // ========== EVENT FLYERS (7) ==========
    flyer1: {
        title: "Church Event Flyer",
        category: "Event Flyer",
        year: "2022",
        client: "Church Organization",
        image: "Images/1church-flyer.png",
        description: "Designed an inspiring church event flyer that effectively communicates the event details while creating an atmosphere of warmth and community. The design balances spiritual imagery with clear information hierarchy for maximum engagement.",
        tags: ["Flyer Design", "Event Design", "Print Design", "Community", "Inspirational"]
    },
    flyer2: {
        title: "Promotional Event Flyer",
        category: "Event Flyer",
        year: "2023",
        client: "Event Promoter",
        image: "Images/1Flyer-1.png",
        description: "Created an eye-catching promotional flyer that drives engagement and excitement. The design uses bold colors and dynamic composition to capture attention and communicate key information effectively.",
        tags: ["Flyer Design", "Promotional", "Bold Design", "Event Marketing", "Print"]
    },
    flyer3: {
        title: "Promotional Event Flyer",
        category: "Event Flyer",
        year: "2022",
        client: "Event Client",
        image: "Images/Flyer 3.jpeg",
        description: "Designed a professional event flyer that balances aesthetic appeal with functional communication. The layout ensures all critical event information is immediately accessible to the audience.",
        tags: ["Flyer Design", "Professional", "Event Promotion", "Clear Layout", "Effective"]
    },
    flyer4: {
        title: "App Launch Event",
        category: "Event Flyer",
        year: "2025",
        client: "Tech Startup",
        image: "Images/We're-Live.png",
        description: "Created an exciting app launch flyer that builds anticipation and drives attendance. The design uses modern tech aesthetics and clear messaging to attract early adopters and create buzz.",
        tags: ["Flyer Design", "App Launch", "Technology", "Modern", "Exciting"]
    },
    flyer5: {
        title: "Sales Event Flyer",
        category: "Event Flyer",
        year: "2021",
        client: "Retail Client",
        image: "Images/Dheeya.png",
        description: "Developed a vibrant sales event flyer that captures attention and drives foot traffic. The design uses strategic color choices and compelling calls-to-action to maximize conversion.",
        tags: ["Flyer Design", "Sales", "Retail", "Promotional", "High Impact"]
    },
    flyer6: {
        title: "Campus Ambassador Campaign",
        category: "Event Flyer",
        year: "2025",
        client: "Education Platform",
        image: "Images/Web3.png",
        description: "Designed a dynamic Web3 campus ambassador campaign flyer that resonates with young, tech-savvy audiences. The design combines cryptocurrency aesthetics with educational messaging.",
        tags: ["Flyer Design", "Web3", "Campus", "Youth Marketing", "Tech"]
    },
    flyer7: {
        title: "Food Promotional Flyer",
        category: "Event Flyer",
        year: "2025",
        client: "Food Business",
        image: "Images/Loaded-Fries.png",
        description: "Created a mouth-watering promotional flyer for loaded fries that uses appetizing imagery and bold design to drive sales and customer engagement.",
        tags: ["Flyer Design", "Food Marketing", "Promotional", "Appetizing", "Sales"]
    },

    // ========== BRAND IDENTITIES (7) ==========
    brand1: {
        title: "Le Fiesta Brand Identity",
        category: "Brand Identity",
        year: "2025",
        client: "Le Fiesta Food",
        image: "Images/Le-Fiesta-Brand.png",
        description: "Developed a comprehensive brand identity system for Le Fiesta Food including logo, color palette, typography, and brand guidelines. The identity captures the vibrant, festive nature of the brand while maintaining professional consistency across all touchpoints.",
        tags: ["Brand Identity", "Visual System", "Brand Guidelines", "Comprehensive", "Food Industry"]
    },
    brand2: {
        title: "Plotty Brand Identity",
        category: "Brand Identity",
        year: "2026",
        client: "Plotty",
        image: "Images/Plotty-Branding.png",
        description: "Created a professional corporate brand identity for Plotty that conveys innovation and industry leadership. The comprehensive system includes visual elements and communication guidelines for consistent brand expression.",
        tags: ["Brand Identity", "Corporate", "Professional", "Innovation", "Comprehensive"]
    },
    brand3: {
        title: "GoTaxi Brand Identity",
        category: "Brand Identity",
        year: "2025",
        client: "GoTaxi",
        image: "Images/GoTaxi-Branding.png",
        description: "Designed a distinctive brand identity system for GoTaxi that differentiates them in the competitive transportation market. The identity combines modern aesthetics with strategic positioning.",
        tags: ["Brand Identity", "Transportation", "Modern", "Strategic", "Distinctive"]
    },
    brand4: {
        title: "Hungry Bun Brand Identity",
        category: "Brand Identity",
        year: "2025",
        client: "Hungry Bun",
        image: "Images/HungryBunAll.png",
        description: "Developed a cohesive brand identity for Hungry Bun that resonates with food lovers. The system provides flexible guidelines for diverse applications while maintaining delicious visual consistency.",
        tags: ["Brand Identity", "Food Brand", "Cohesive", "Flexible", "Appetizing"]
    },
    brand5: {
        title: "Afina Brand Identity",
        category: "Brand Identity",
        year: "2024",
        client: "Afina",
        image: "Images/Afina-Brand.png",
        description: "Created a modern brand identity for Afina that positions the company for future growth while maintaining professional credibility. The design balances innovation with trust.",
        tags: ["Brand Identity", "Modern", "Professional", "Growth", "Innovation"]
    },
    brand6: {
        title: "Tanii Visual Identity",
        category: "Visual Identity",
        year: "2023",
        client: "Tanii",
        image: "Images/Tanii Branding.jpg",
        description: "Designed a compelling visual identity for Tanii that tells the brand's story through cohesive visual elements. The system creates emotional connections while driving business objectives.",
        tags: ["Visual Identity", "Storytelling", "Emotional", "Connection", "Cohesive"]
    },
    brand7: {
        title: "Aidnovate Brand Identity",
        category: "Brand Identity",
        year: "2024",
        client: "Aidnovate",
        image: "Images/Aidnovate-Branding.png",
        description: "Developed a breakthrough brand identity for Aidnovate that emphasizes innovation in the aid sector. The bold design establishes strong recognition and differentiation in the nonprofit space.",
        tags: ["Brand Identity", "Innovation", "Nonprofit", "Bold", "Impactful"]
    },

    // ========== MOTION GRAPHICS (3) ==========
    motion1: {
        title: "Palm Logo Animation",
        category: "Motion Graphics",
        year: "2025",
        client: "Palm Brand",
        image: "Images/Palm Logo.gif",
        description: "Created a smooth and engaging logo animation that brings the Palm brand identity to life through fluid motion. The animation uses strategic timing and easing to create memorable brand moments across digital platforms.",
        tags: ["Motion Graphics", "Logo Animation", "Brand Motion", "Digital", "Engaging"]
    },
    motion2: {
        title: "Le Fiesta Motion Graphics",
        category: "Motion Graphics",
        year: "2025",
        client: "Le Fiesta Food",
        image: "Images/Le-Fiesta Motion.gif",
        description: "Developed dynamic motion graphics for Le Fiesta Food's digital presence. The animations enhance brand storytelling while maintaining professional polish and creating engaging social media content.",
        tags: ["Motion Graphics", "Food Brand", "Social Media", "Animation", "Digital Marketing"]
    },
    motion3: {
        title: "Sweet Brand Animation",
        category: "Motion Graphics",
        year: "2025",
        client: "Sweet Brand",
        image: "Images/Sweet.gif",
        description: "Designed captivating motion graphics that elevate brand presence across digital channels. The animations use creative transitions and effects to maximize engagement and shareability.",
        tags: ["Motion Graphics", "Brand Animation", "Digital", "Engaging", "Creative"]
    },

    // ========== SOCIAL MEDIA (1) ==========
    social1: {
        title: "Bitcoin Pizza Day Campaign",
        category: "Social Media",
        year: "2024",
        client: "Crypto Community",
        image: "Images/Bitcoin-Pizza-Day.png",
        description: "Designed engaging social media graphics celebrating Bitcoin Pizza Day that drive platform-specific engagement and brand awareness. The campaign uses crypto culture aesthetics optimized for maximum impact.",
        tags: ["Social Media", "Crypto", "Digital Marketing", "Engagement", "Community"]
    },

    // ========== BRAND STICKERS (3) ==========
    sticker1: {
        title: "Plantain Brand Stickers",
        category: "Sticker Design",
        year: "2024",
        client: "Food Brand",
        image: "Images/Plantain.jpg",
        description: "Designed playful and authentic brand stickers that serve as both merchandise and marketing materials. The stickers capture the brand's personality while creating emotional connections with customers.",
        tags: ["Sticker Design", "Brand Merchandise", "Playful", "Authentic", "Food Brand"]
    },
    sticker2: {
        title: "Yay Brand Stickers",
        category: "Sticker Design",
        year: "2023",
        client: "Brand Client",
        image: "Images/yay.jpg",
        description: "Created a collection of energetic brand stickers that increase visibility and create brand advocates. The designs are optimized for various applications from packaging to guerrilla marketing.",
        tags: ["Sticker Design", "Brand Visibility", "Energetic", "Marketing", "Fun"]
    },
    sticker3: {
        title: "Esto Brand Stickers",
        category: "Sticker Design",
        year: "2024",
        client: "Esto Brand",
        image: "Images/esto.jpg",
        description: "Designed distinctive sticker graphics that enhance brand recognition and customer engagement. The stickers work as standalone promotional items and as part of larger marketing initiatives.",
        tags: ["Sticker Design", "Recognition", "Engagement", "Promotional", "Distinctive"]
    },

    // ========== ILLUSTRATIONS (3) ==========
    illustration1: {
        title: "Kin Brand Illustration",
        category: "Illustration",
        year: "2024",
        client: "Brand Client",
        image: "Images/Kin.jpg",
        description: "Created custom illustrations that enhance brand storytelling and visual communication. The versatile designs work across various brand touchpoints from packaging to digital platforms.",
        tags: ["Illustration", "Custom Artwork", "Storytelling", "Versatile", "Brand Communication"]
    },
    illustration2: {
        title: "Kin Brand Illustration 2",
        category: "Illustration",
        year: "2025",
        client: "Brand Client",
        image: "Images/Kin2.jpg",
        description: "Developed distinctive illustrations that differentiate the brand and create memorable visual experiences. The artwork combines creativity with strategic brand objectives.",
        tags: ["Illustration", "Distinctive", "Memorable", "Creative", "Strategic"]
    },
    illustration3: {
        title: "Kin Brand Illustration 3",
        category: "Illustration",
        year: "2025",
        client: "Brand Client",
        image: "Images/Kin3.jpg",
        description: "Designed engaging illustrations that bring brand stories to life and create emotional connections with audiences. The artwork maintains consistency while allowing for creative expression.",
        tags: ["Illustration", "Engaging", "Emotional", "Storytelling", "Consistent"]
    },

    // ========== MERCHANDISE (3) ==========
    merch1: {
        title: "Since Merchandise Design",
        category: "Merchandise",
        year: "2023",
        client: "Since Brand",
        image: "Images/Since.jpg",
        description: "Developed merchandise designs that successfully translate brand identity across physical products. The designs maintain brand integrity while optimizing for product-specific requirements and manufacturing constraints.",
        tags: ["Merchandise Design", "Product Design", "Brand Application", "Physical Products", "Quality"]
    },
    merch2: {
        title: "Vital Hand Bag Design",
        category: "Merchandise",
        year: "2021",
        client: "Vital Brand",
        image: "Images/Vital Hand Bag.png",
        description: "Created compelling hand bag merchandise design that fans want to use. The design balances brand promotion with aesthetic appeal to create products people genuinely love.",
        tags: ["Merchandise Design", "Hand Bag", "Brand Love", "Aesthetic", "Practical"]
    },
    merch3: {
        title: "Delight T-Shirt Design",
        category: "Merchandise",
        year: "2021",
        client: "Delight Brand",
        image: "Images/Delight-T-shirt.png",
        description: "Designed a comprehensive t-shirt collection that extends brand presence into customers' daily lives. The products work as both promotional items and revenue-generating merchandise.",
        tags: ["Merchandise Design", "T-Shirt", "Apparel", "Wearable", "Brand Extension"]
    },

    // ========== BRAND BADGES (4) ==========
    badge1: {
        title: "Marie Tag Design",
        category: "Badge Design",
        year: "2022",
        client: "Marie Brand",
        image: "Images/Marie.jpg",
        description: "Designed brand tags and emblems that serve as visual stamps of quality and authenticity. These versatile design elements work across packaging, promotional materials, and digital platforms.",
        tags: ["Badge Design", "Tag Design", "Quality Mark", "Authentic", "Versatile"]
    },
    badge2: {
        title: "Flag Design",
        category: "Badge Design",
        year: "2025",
        client: "Brand Client",
        image: "Images/Flag.png",
        description: "Created distinctive flag badge designs that enhance brand recognition and communicate brand values. The badges work effectively at various sizes and across different media.",
        tags: ["Badge Design", "Flag Design", "Recognition", "Brand Values", "Scalable"]
    },
    badge3: {
        title: "DDS Brand Badge",
        category: "Badge Design",
        year: "2023",
        client: "DDS Brand",
        image: "Images/dds.jpg",
        description: "Developed professional badge designs that add credibility and visual interest to brand communications. The designs balance tradition with contemporary aesthetics.",
        tags: ["Badge Design", "Professional", "Credibility", "Contemporary", "Visual Interest"]
    },
    badge4: {
        title: "Soft Brand Badge",
        category: "Badge Design",
        year: "2021",
        client: "Soft Brand",
        image: "Images/soft.jpg",
        description: "Designed memorable badge graphics that strengthen brand identity and create visual consistency across touchpoints. The badges serve as powerful micro-branding elements.",
        tags: ["Badge Design", "Memorable", "Consistency", "Micro-Branding", "Identity"]
    }
};

// Modal Functionality
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const viewButtons = document.querySelectorAll('.view-btn');

viewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const projectId = button.getAttribute('data-project');
        const project = projectData[projectId];
        
        if (project) {
            modalBody.innerHTML = `
                <img src="${project.image}" alt="${project.title}" class="modal-image" onerror="this.style.display='none'">
                <h2 class="modal-title">${project.title}</h2>
                <div class="modal-meta">
                    <div class="meta-item">
                        <span class="meta-label">Category</span>
                        <span class="meta-value">${project.category}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Year</span>
                        <span class="meta-value">${project.year}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Client</span>
                        <span class="meta-value">${project.client}</span>
                    </div>
                </div>
                <p class="modal-description">${project.description}</p>
                <div class="modal-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            `;
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal
modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Page Load Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Scroll Animation for Gallery Items
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50);
        }
    });
}, observerOptions);

// Observe gallery items
galleryItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(item);
});

console.log('%c🎨 Gallery | Ibrahim Tijani Lukman', 'background:#8B5CF6;color:#fff;padding:12px 24px;font-size:16px;font-weight:bold');
console.log('%c✨ 34 Projects with YOUR Images!', 'background:#D4FF00;color:#0A0A0F;padding:8px 16px;font-size:14px;font-weight:bold');