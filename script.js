document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    lucide.createIcons();

    // 2. Scroll Fade-in Animation (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove hidden classes, add visible ones
                entry.target.classList.remove('opacity-0', 'translate-y-12');
                entry.target.classList.add('opacity-100', 'translate-y-0');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-element').forEach(el => {
        observer.observe(el);
    });

    // 3. Magic Cursor Sparkles
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.15) return; // Control density of sparkles

        const sparkle = document.createElement('div');
        sparkle.className = 'pointer-events-none fixed z-50 text-amber-300 font-bold';
        sparkle.innerHTML = '✨';
        sparkle.style.left = `${e.clientX - 10}px`;
        sparkle.style.top = `${e.clientY - 10}px`;
        sparkle.style.animation = 'sparkle-fade 1s linear forwards';
        
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    });

    // 4. Confetti Animation
    const celebrateBtn = document.getElementById('celebrate-btn');
    celebrateBtn.addEventListener('click', () => {
        const colors = ['#FFC0CB', '#FFD700', '#87CEFA', '#FFA07A', '#98FB98'];
        for (let i = 0; i < 120; i++) {
            const conf = document.createElement('div');
            conf.className = 'fixed z-[100] w-3 h-4 rounded-sm pointer-events-none';
            conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            conf.style.left = `${Math.random() * 100}vw`;
            conf.style.top = `-20px`;
            
            // Randomize duration, delay, and physics
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 0.5;
            conf.style.animation = `confetti-fall ${duration}s ease-in ${delay}s forwards`;
            
            document.body.appendChild(conf);
            setTimeout(() => conf.remove(), (duration + delay) * 1000);
        }
    });

    // 5. Background Music Toggle
    const audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            musicBtn.innerHTML = '<i data-lucide="music" class="w-6 h-6 text-slate-400 group-hover:text-pink-400 transition-colors"></i>';
        } else {
            audio.play();
            musicBtn.innerHTML = '<i data-lucide="music" class="w-6 h-6 text-pink-500 animate-pulse"></i>';
        }
        // Re-initialize icon after swapping innerHTML
        lucide.createIcons();
        isPlaying = !isPlaying;
    });

    // 6. Image Upload Handling (Live swapping)
    const imageUpload = document.getElementById('image-upload');
    const heroImage = document.getElementById('hero-image');

    imageUpload.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
            heroImage.src = URL.createObjectURL(e.target.files[0]);
        }
    });
});