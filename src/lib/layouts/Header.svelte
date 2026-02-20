<script lang="ts">
    import Button from '$lib/components/ui/button/button.svelte';
    import { ArrowRightIcon, AlignJustify, XIcon, Sun, Moon, ChevronDown } from 'lucide-svelte';
    import { fly } from 'svelte/transition';
    import PIQLogo from '$lib/assets/imgs/PIQLogo_Orange.svg';
    import { onMount } from 'svelte';
    
    let hamburgerMenuIsOpen = false;
    let isDarkMode = false;
    let isScrolled = false;
    let lastScrollTop = 0;
    let isScrollingUp = true;
    let scrollTimeout: NodeJS.Timeout;

    function scrollToSection(sectionId: string) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        if (hamburgerMenuIsOpen) {
            hamburgerMenuIsOpen = false;
        }
    }

    const toolsLinks = [
        { label: 'Priority Voucher Database', href: '/rpd' },
    ];

    onMount(() => {
        const handleScroll = () => {
            const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
            isScrollingUp = currentScroll < lastScrollTop;
            lastScrollTop = currentScroll;
            isScrolled = currentScroll > 50;
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                isScrolled = false;
            }, 150);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (scrollTimeout) clearTimeout(scrollTimeout);
        };
    });

    function toggleMenu() {
        hamburgerMenuIsOpen = !hamburgerMenuIsOpen;
        document.documentElement.classList.toggle('overflow-hidden', hamburgerMenuIsOpen);
    }

</script>

<style>
    header {
        transform: translateY(0);
        will-change: transform, height, padding;
    }

    .transition-all {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
</style>