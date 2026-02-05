const chips = document.querySelectorAll('.chip');
const menuBtn = document.querySelector('.header-left .icon-btn');
const sidebar = document.querySelector('#contentContainer');
const content = document.querySelector('.content');
const menuCon = document.querySelector(".menu-container");
const createBtn = document.querySelector(".create-btn");
const videoCards = document.querySelectorAll('.video-card');

menuBtn.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-collapsed');
});

if (createBtn) {
    createBtn.addEventListener('click', () => {
        if (menuCon) menuCon.classList.toggle('hidden');
    });
}

chips.forEach(chip => {
    chip.addEventListener('click', () => {
        const activeChip = document.querySelector('.chip.active');
        if (activeChip) activeChip.classList.remove('active');
        chip.classList.add('active');

        const category = chip.textContent.trim();

        videoCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');

            if (category === 'Все' || category === 'All') {
                card.style.display = 'block';
            } else if (category === cardCategory) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
