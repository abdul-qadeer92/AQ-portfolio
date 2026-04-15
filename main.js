   
        lucide.createIcons();

        const menuToggle = document.getElementById('menuToggle');
        const menuClose = document.getElementById('menuClose');
        const mobileMenu = document.getElementById('mobileMenu');
        const menuOverlay = document.getElementById('menuOverlay');
        function openMenu() { mobileMenu.classList.add('open'); menuOverlay.classList.remove('hidden'); }
        function closeMenu() { mobileMenu.classList.remove('open'); menuOverlay.classList.add('hidden'); }
        menuToggle.addEventListener('click', openMenu);
        menuClose.addEventListener('click', closeMenu);
        menuOverlay.addEventListener('click', closeMenu);
        document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', closeMenu));

        const observer = new IntersectionObserver(e => e.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('reveal-visible'); }), { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        const skillObs = new IntersectionObserver(e => e.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); }), { threshold: 0.5 });
        document.querySelectorAll('.skill-fill').forEach(b => skillObs.observe(b));

        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => { b.classList.remove('bg-rose-600','text-white'); b.classList.add('bg-white/5','text-slate-500','border','border-white/8'); });
                btn.classList.remove('bg-white/5','text-slate-500','border','border-white/8');
                btn.classList.add('bg-rose-600','text-white');
                const f = btn.dataset.filter;
                projectCards.forEach(c => {
                    if (f === 'all' || c.dataset.category === f) {
                        c.style.display = ''; c.style.opacity = '0'; c.style.transform = 'translateY(16px)';
                        requestAnimationFrame(() => { c.style.transition = 'opacity 0.4s ease, transform 0.4s ease'; c.style.opacity = '1'; c.style.transform = 'translateY(0)'; });
                    } else { c.style.opacity = '0'; c.style.transform = 'translateY(16px)'; setTimeout(() => c.style.display = 'none', 400); }
                });
            });
        });

        const contactForm = document.getElementById('contactForm');
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toastMessage');
        function showToast(msg, ok = true) {
            toastMsg.textContent = msg;
            toast.style.background = ok ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)';
            toast.style.borderColor = ok ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)';
            toast.querySelector('i').style.color = ok ? '#4ade80' : '#f87171';
            toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 4000);
        }
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const n = document.getElementById('nameInput').value.trim();
            const em = document.getElementById('emailInput').value.trim();
            const m = document.getElementById('messageInput').value.trim();
            if (!n || !em || !m) { showToast('Please fill in all required fields.', false); return; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { showToast('Please enter a valid email.', false); return; }
            const btn = contactForm.querySelector('button[type="submit"]');
            btn.innerHTML = '<span class="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Sending...';
            btn.disabled = true;
            setTimeout(() => { showToast('Message sent successfully!'); contactForm.reset(); btn.innerHTML = 'Send Message <i data-lucide="send" class="w-4 h-4"></i>'; btn.disabled = false; lucide.createIcons(); }, 1500);
        });

        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        window.addEventListener('scroll', () => {
            let cur = '';
            sections.forEach(s => { if (scrollY >= s.offsetTop - 100) cur = s.id; });
            navLinks.forEach(l => { l.classList.remove('text-rose-400','text-white'); l.classList.add('text-slate-500'); if (l.getAttribute('href') === '#' + cur) { l.classList.remove('text-slate-500'); l.classList.add('text-rose-400'); } });
        });
   