const sheet = document.getElementById('searchSheet');
const handle = document.getElementById('sheetHandle');

handle.addEventListener('click', () => {
    sheet.classList.toggle('collapsed');
});

// open by default; swipe up to collapse, swipe down to bring it back
let touchStartY = 0;

sheet.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
});

sheet.addEventListener('touchmove', (e) => {
    const deltaY = e.touches[0].clientY - touchStartY;
    if (deltaY < -24) {
        sheet.classList.add('collapsed');
    } else if (deltaY > 24) {
        sheet.classList.remove('collapsed');
    }
});

const overlay = document.getElementById('roomOverlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayText = document.getElementById('overlayText');
const overlayClose = document.getElementById('overlayClose');

const roomInfo = {
    cafe: {
        title: 'Café',
        text: 'Grab a coffee or snack between classes. Open 8am to 6pm, weekdays.'
    },
    toilets: {
        title: 'Toilets',
        text: 'Accessible restrooms are located here, next to the main corridor.'
    },
    reception: {
        title: 'Reception',
        text: 'Front desk for visitor check-in, lost property and general enquiries.'
    },
    office: {
        title: 'Office',
        text: 'Staff office. Visitors should check in at Reception first.'
    },
    entrance: {
        title: 'Main Entrance',
        text: 'The main building entrance and default starting point for navigation.'
    },
    lift: {
        title: 'Lift',
        text: 'Step-free access to all floors.'
    },
    stairs: {
        title: 'Stairs',
        text: 'Stairs connecting all floors.'
    }
};

document.querySelectorAll('[data-room]').forEach((el) => {
    el.addEventListener('click', () => {
        const info = roomInfo[el.dataset.room];
        if (!info) return;
        overlayTitle.textContent = info.title;
        overlayText.textContent = info.text;
        overlay.classList.add('show');
    });
});

overlayClose.addEventListener('click', () => overlay.classList.remove('show'));

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('show');
});
