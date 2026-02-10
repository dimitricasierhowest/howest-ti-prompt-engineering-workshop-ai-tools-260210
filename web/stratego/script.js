
document.addEventListener('DOMContentLoaded', () => {
    const loreToggle = document.getElementById('loreToggle');
    const toggleLabels = document.querySelectorAll('.toggle-label');
    const cards = document.querySelectorAll('.card');

    loreToggle.addEventListener('change', (e) => {
        const isLoreMode = !e.target.checked; // If checked, it's Rule mode (right side) in some designs, but let's stick to label logic
        // Actually, let's look at the label active state logic.

        // If checked -> Switch is on the right -> Rules Mode?
        // Let's assume unchecked = Left (Rules), Checked = Right (Lore)? Or vice versa.
        // The HTML structure is: Rules [switch] Lore

        const showLore = e.target.checked;

        // Update Labels
        toggleLabels[0].classList.toggle('active', !showLore); // Rule label
        toggleLabels[1].classList.toggle('active', showLore);  // Lore label

        // Update Cards
        cards.forEach(card => {
            const loreText = card.querySelector('.lore-text');
            const ruleText = card.querySelector('.rule-text');

            if (showLore) {
                loreText.classList.remove('hidden');
                ruleText.classList.add('hidden');
            } else {
                loreText.classList.add('hidden');
                ruleText.classList.remove('hidden');
            }
        });
    });

    // Initialize state
    loreToggle.checked = true; // Default to Lore

    // Parallax Effect for Background
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const bg = document.querySelector('.background-layer');
        bg.style.transform = `translateY(${scrolled * 0.2}px)`;
    });
});
