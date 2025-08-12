<template>
    <header :class="[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out',
        !isNavbarVisible
            ? 'transform -translate-y-full'
            : 'transform translate-y-0',
        isScrolled
            ? 'bg-transparent shadow-md backdrop-blur-sm'
            : 'bg-cyan-600',
    ]">
        <div v-if="!isScrolled" class="hidden lg:block bg-black/20 border-b border-white/10">
            <div class="container mx-auto px-6">
                <div class="flex justify-between items-center py-2 text-sm">
                    <div class="flex items-center space-x-6 text-white/90">
                        <a href="mailto:pt.qmas@gmail.com"
                            class="flex items-center space-x-2 hover:text-white transition-colors duration-300 group">
                            <i class="fas fa-envelope text-blue-200 group-hover:scale-110 transition-transform"></i>
                            <span>CV. POLLACHEIAL NETWORKS</span>
                        </a>

                        <a href="tel:+6285253633890"
                            class="flex items-center space-x-2 hover:text-white transition-colors duration-300 group">
                            <i class="fas fa-phone text-blue-200 group-hover:scale-110 transition-transform"></i>
                            <span>085253633890</span>
                        </a>

                        <div class="flex items-center space-x-2">
                            <i class="fas fa-map-marker-alt text-blue-200"></i>
                            <span>Malang, Jawa Timur</span>
                        </div>
                    </div>

                    <div class="flex items-center space-x-3">
                        <span class="text-white/70 text-xs font-medium">Follow Us:</span>

                        <a href="https://www.facebook.com/qmas.pusat/" target="_blank"
                            class="w-8 h-8 bg-white/10 hover:bg-blue-600 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                            <i class="fab fa-facebook-f text-xs"></i>
                        </a>

                        <a href="https://www.instagram.com/qmas.jaktim/" target="_blank"
                            class="w-8 h-8 bg-white/10 hover:bg-pink-500 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                            <i class="fab fa-instagram text-xs"></i>
                        </a>

                        <a href="https://www.youtube.com/@channelqmas" target="_blank"
                            class="w-8 h-8 bg-white/10 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                            <i class="fab fa-youtube text-xs"></i>
                        </a>

                        <a href="https://www.linkedin.com/company/consumers-international" target="_blank"
                            class="w-8 h-8 bg-white/10 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                            <i class="fab fa-linkedin-in text-xs"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <nav class="container mx-auto px-6">
            <div class="flex items-center justify-between py-4">
                <router-link to="/" class="flex items-center space-x-3 group" @click="closeMobileMenu">
                    <div class="relative">
                        <img src="../assets/logo1.png" alt="Q-MAS Logo" :class="[
                            'object-contain transition-all duration-300 group-hover:scale-105',
                            isScrolled ? 'h-12 sm:h-14' : 'h-14 sm:h-16',
                        ]" />
                        <div
                            class="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        </div>
                    </div>
                    <div class="hidden sm:block">
                        <h1 :class="[
                            'font-bold text-lg transition-colors duration-300',
                            isScrolled ? 'text-gray-800' : 'text-white',
                        ]">
                            FISIOTERAPI
                        </h1>
                        <p :class="[
                            'text-xs transition-colors duration-300',
                            isScrolled ? 'text-gray-600' : 'text-blue-100',
                        ]">
                            Solusi Gerak Aktif.
                        </p>
                    </div>
                </router-link>

                <div class="hidden lg:flex items-center space-x-1">
                    <router-link to="/" class="nav-link group px-4 py-2 rounded-xl transition-all duration-300"
                        :class="navLinkClasses">
                        <i class="fas fa-home mr-2 group-hover:scale-110 transition-transform"></i>
                        <span>Beranda</span>
                    </router-link>

                    <router-link to="/tentangkami"
                        class="nav-link group px-4 py-2 rounded-xl transition-all duration-300" :class="navLinkClasses">
                        <i class="fas fa-box-open mr-2 group-hover:scale-110 transition-transform"></i>
                        <span>Tentang kami</span>
                    </router-link>

                    <div class="relative">
                        <button @click="toggleDropdown('informasi')"
                            class="nav-link group px-4 py-2 rounded-xl transition-all duration-300 flex items-center space-x-2"
                            :class="[navLinkClasses, isDropdownOpen.informasi ? 'bg-cyan-600 text-blue-600' : '']">
                            <i class="fas fa-newspaper mr-2 group-hover:scale-110 transition-transform"></i>
                            <span>Informasi</span>
                            <svg :class="['w-3 h-3 ml-1 transition-transform', isDropdownOpen.informasi ? 'rotate-180' : '']"
                                fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>

                        <!-- Dropdown Menu -->
                        <div v-show="isDropdownOpen.informasi"
                            class="absolute top-full left-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                            <router-link to="/informasi"
                                class="block px-4 py-2 text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-t-lg"
                                @click="closeDropdown('informasi')">
                                Kontak dan Lokasi
                            </router-link>
                            <router-link to="/jadwal"
                                class="block px-4 py-2 text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded-b-lg"
                                @click="closeDropdown('informasi')">
                                Jadwal
                            </router-link>
                        </div>
                    </div>


                    <router-link to="/layanan" class="nav-link group px-4 py-2 rounded-xl transition-all duration-300"
                        :class="navLinkClasses">
                        <i class="fas fa-address-card mr-2 group-hover:scale-110 transition-transform"></i>
                        <span>Layanan</span>
                    </router-link>
                </div>

                <div class="flex items-center space-x-4">
                    <a href="https://wa.me/+6281333015767" target="_blank"
                        class="hidden lg:flex items-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                        <i class="fab fa-whatsapp"></i>
                        <span>Pesan Sekarang</span>
                    </a>

                    <button @click="toggleMobileMenu"
                        class="lg:hidden relative w-10 h-10 rounded-xl transition-all duration-300 focus:outline-none"
                        :class="[
                            isScrolled
                                ? 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                                : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm',
                        ]" aria-label="Toggle menu">
                        <div class="absolute inset-0 flex items-center justify-center">
                            <div class="relative w-5 h-5">
                                <span :class="[
                                    'absolute left-0 w-5 h-0.5 transition-all duration-300 transform origin-center',
                                    isScrolled ? 'bg-gray-700' : 'bg-white',
                                    isMobileMenuOpen ? 'top-2 rotate-45' : 'top-1',
                                ]"></span>
                                <span :class="[
                                    'absolute left-0 top-2 w-5 h-0.5 transition-all duration-300',
                                    isScrolled ? 'bg-gray-700' : 'bg-white',
                                    isMobileMenuOpen ? 'opacity-0' : 'opacity-100',
                                ]"></span>
                                <span :class="[
                                    'absolute left-0 w-5 h-0.5 transition-all duration-300 transform origin-center',
                                    isScrolled ? 'bg-gray-700' : 'bg-white',
                                    isMobileMenuOpen ? 'top-2 -rotate-45' : 'top-3',
                                ]"></span>
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        </nav>

        <transition name="fade">
            <div v-if="isMobileMenuOpen" class="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                @click="closeMobileMenu"></div>
        </transition>

        <transition name="slide">
            <div v-if="isMobileMenuOpen"
                class="lg:hidden fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl z-50 overflow-y-auto">
                <div class="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                    <div class="flex items-center justify-between mb-4">
                        <div class="flex items-center space-x-3">
                            <img src="../assets/company/LOGO Q-MAS M.png" alt="Q-MAS Logo"
                                class="h-12 w-auto object-contain" />
                            <div>
                                <h2 class="font-bold text-lg">Q-MAS</h2>
                                <p class="text-blue-100 text-sm">Air Minum Berkualitas</p>
                            </div>
                        </div>
                        <button @click="closeMobileMenu"
                            class="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors duration-300">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="space-y-2 text-sm">
                        <a href="tel:+6281333015767" class="flex items-center space-x-2 text-blue-100 hover:text-white">
                            <i class="fas fa-phone text-xs"></i>
                            <span>0813 3301 5767</span>
                        </a>
                        <a href="mailto:pt.qmas@gmail.com"
                            class="flex items-center space-x-2 text-blue-100 hover:text-white">
                            <i class="fas fa-envelope text-xs"></i>
                            <span>pt.qmas@gmail.com</span>
                        </a>
                    </div>
                </div>

                <div class="p-6 space-y-2">
                    <router-link to="/" @click="closeMobileMenu"
                        class="mobile-nav-link flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 group">
                        <div
                            class="w-10 h-10 bg-blue-50 group-hover:bg-blue-100 rounded-lg flex items-center justify-center transition-colors duration-300">
                            <i class="fas fa-home text-blue-600"></i>
                        </div>
                        <span class="font-medium text-gray-700 group-hover:text-blue-600">Beranda</span>
                    </router-link>

                    <router-link to="/product-Qmas" @click="closeMobileMenu"
                        class="mobile-nav-link flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 group">
                        <div
                            class="w-10 h-10 bg-blue-50 group-hover:bg-blue-100 rounded-lg flex items-center justify-center transition-colors duration-300">
                            <i class="fas fa-box-open text-blue-600"></i>
                        </div>
                        <span class="font-medium text-gray-700 group-hover:text-blue-600">Produk Kami</span>
                    </router-link>

                    <router-link to="/news" @click="closeMobileMenu"
                        class="mobile-nav-link flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 group">
                        <div
                            class="w-10 h-10 bg-blue-50 group-hover:bg-blue-100 rounded-lg flex items-center justify-center transition-colors duration-300">
                            <i class="fas fa-newspaper text-blue-600"></i>
                        </div>
                        <span class="font-medium text-gray-700 group-hover:text-blue-600">Berita</span>
                    </router-link>

                    <router-link to="/kontak-kami" @click="closeMobileMenu"
                        class="mobile-nav-link flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 group">
                        <div
                            class="w-10 h-10 bg-blue-50 group-hover:bg-blue-100 rounded-lg flex items-center justify-center transition-colors duration-300">
                            <i class="fas fa-address-card text-blue-600"></i>
                        </div>
                        <span class="font-medium text-gray-700 group-hover:text-blue-600">Kontak Kami</span>
                    </router-link>
                </div>

                <div class="p-6 border-t border-gray-100 space-y-4">
                    <a href="https://wa.me/+6281333015767" target="_blank" @click="closeMobileMenu"
                        class="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                        <i class="fab fa-whatsapp text-xl"></i>
                        <span>Pesan via WhatsApp</span>
                    </a>

                    <a href="tel:+6281333015767" @click="closeMobileMenu"
                        class="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white p-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2">
                        <i class="fas fa-phone"></i>
                        <span>Telepon Langsung</span>
                    </a>
                </div>

                <div class="p-6 border-t border-gray-100 bg-gray-50">
                    <h3 class="text-sm font-semibold text-gray-600 mb-4">Ikuti Kami</h3>
                    <div class="flex justify-center space-x-4">
                        <a href="https://www.facebook.com/qmas.pusat/" target="_blank"
                            class="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110">
                            <i class="fab fa-facebook-f"></i>
                        </a>

                        <a href="https://www.instagram.com/qmas.jaktim/" target="_blank"
                            class="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110">
                            <i class="fab fa-instagram"></i>
                        </a>

                        <a href="https://www.youtube.com/@channelqmas" target="_blank"
                            class="w-12 h-12 bg-red-600 hover:bg-red-700 text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110">
                            <i class="fab fa-youtube"></i>
                        </a>

                        <a href="https://www.linkedin.com/company/consumers-international" target="_blank"
                            class="w-12 h-12 bg-blue-700 hover:bg-blue-800 text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110">
                            <i class="fab fa-linkedin-in"></i>
                        </a>
                    </div>

                    <div class="mt-6 text-center">
                        <p class="text-xs text-gray-500">
                            &copy; 2024 Q-MAS. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </transition>
    </header>
</template>

<script>
export default {
    name: "NavbarLandingPage",
    data() {
        return {
            isMobileMenuOpen: false,
            isNavbarVisible: true,
            isScrolled: false,
            lastScrollY: 0,
            isMobile: false,
            isDropdownOpen: {
                informasi: false,
            },
        };
    },
    computed: {
        navLinkClasses() {
            return this.isScrolled
                ? "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                : "text-white hover:text-blue-200 hover:bg-white/10";
        },
    },
    methods: {
        toggleMobileMenu() {
            this.isMobileMenuOpen = !this.isMobileMenuOpen;
            this.toggleBodyScroll();
        },

        closeMobileMenu() {
            if (this.isMobileMenuOpen) {
                this.isMobileMenuOpen = false;
                this.enableBodyScroll();
            }
        },

        toggleBodyScroll() {
            if (this.isMobileMenuOpen) {
                document.body.style.overflow = "hidden";
                document.documentElement.style.overflow = "hidden";
            } else {
                this.enableBodyScroll();
            }
        },

        enableBodyScroll() {
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";
        },

        handleScroll() {
            const currentScrollY = window.scrollY;

            this.isScrolled = currentScrollY > 50;

            if (currentScrollY < this.lastScrollY || currentScrollY < 100) {
                this.isNavbarVisible = true;
            } else if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
                this.isNavbarVisible = false;
                this.closeMobileMenu();
                this.closeDropdown('informasi'); // close dropdown on scroll hide navbar
            }

            this.lastScrollY = currentScrollY;
        },

        handleResize() {
            this.isMobile = window.innerWidth < 1024;
            if (!this.isMobile && this.isMobileMenuOpen) {
                this.closeMobileMenu();
            }
        },

        toggleDropdown(menu) {
            this.isDropdownOpen[menu] = !this.isDropdownOpen[menu];
        },

        closeDropdown(menu) {
            this.isDropdownOpen[menu] = false;
        },

        handleClickOutside(event) {
            // Close mobile menu if click outside
            if (this.isMobileMenuOpen && !this.$el.contains(event.target)) {
                this.closeMobileMenu();
            }
            // Close dropdown if open and click outside
            if (this.isDropdownOpen.informasi && !this.$el.contains(event.target)) {
                this.closeDropdown('informasi');
            }
        },
    },

    mounted() {
        window.addEventListener("scroll", this.handleScroll, { passive: true });
        window.addEventListener("resize", this.handleResize);
        document.addEventListener("click", this.handleClickOutside);

        this.handleResize();
        this.handleScroll();
    },

    beforeUnmount() {
        window.removeEventListener("scroll", this.handleScroll);
        window.removeEventListener("resize", this.handleResize);
        document.removeEventListener("click", this.handleClickOutside);
        this.enableBodyScroll();
    },
};
</script>


<style scoped>
/* Navigation Link Animations */
.nav-link {
    position: relative;
    overflow: hidden;
}

.nav-link::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #3b82f6, #1d4ed8);
    transition: all 0.3s ease;
    transform: translateX(-50%);
}

.nav-link:hover::before {
    width: 100%;
}

.nav-link.router-link-active::before {
    width: 100%;
    background: linear-gradient(90deg, #fbbf24, #f59e0b);
}

/* Mobile Navigation Animations */
.mobile-nav-link {
    position: relative;
    overflow: hidden;
    z-index: 1;
    /* Ensure content is above the ::before pseudo-element */
}

.mobile-nav-link::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    width: 0;
    height: 100%;
    background: #e0f2fe;
    /* blue-100 */
    transition: width 0.3s ease;
    z-index: -1;
}

.mobile-nav-link:hover::before {
    width: 100%;
}

/* Transition Animations */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.slide-enter-active {
    transition: transform 0.3s ease-out;
}

.slide-leave-active {
    transition: transform 0.3s ease-in;
}

.slide-enter-from,
.slide-leave-to {
    transform: translateX(100%);
}

/* Custom Scrollbar for Mobile Menu */
.overflow-y-auto::-webkit-scrollbar {
    width: 4px;
}

.overflow-y-auto::-webkit-scrollbar-track {
    background: #f1f5f9;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 2px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
}

/* Enhanced Mobile Styles */
@media (max-width: 640px) {
    .container {
        padding-left: 1rem;
        padding-right: 1rem;
    }
}

/* Backdrop Blur Support */
@supports (-webkit-backdrop-filter: blur(4px)) or (backdrop-filter: blur(4px)) {
    .backdrop-blur-sm {
        -webkit-backdrop-filter: blur(4px);
        backdrop-filter: blur(4px);
    }
}

/* Improved Focus States */
.nav-link:focus-visible,
.mobile-nav-link:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
    border-radius: 0.5rem;
}

/* Animation Performance */
.nav-link,
.mobile-nav-link,
.transition-all {
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    transform: translateZ(0);
}

/* --- ACTIVE ROUTE STYLING (UPDATED) --- */

/* Active style for DESKTOP navigation links */
.nav-link.router-link-active {
    color: #fbbf24 !important;
    font-weight: 600;
}

.nav-link.router-link-active i {
    color: #fbbf24 !important;
    /* Ensure icon color matches */
}

/* Active style for MOBILE navigation links */
.mobile-nav-link.router-link-active {
    background-color: #e0f2fe;
    /* bg-blue-100 */
}

.mobile-nav-link.router-link-active div {
    background-color: #bfdbfe;
    /* bg-blue-200 */
}

.mobile-nav-link.router-link-active span,
.mobile-nav-link.router-link-active i {
    color: #2563eb;
    /* text-blue-600 */
    font-weight: 600;
}
</style>