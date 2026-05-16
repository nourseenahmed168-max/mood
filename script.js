const moodAudio = new Audio();

// Generate Petals
function createPetals() {
    const container = document.getElementById('petalContainer');
    for (let i = 0; i < 35; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        const size = Math.random() * 15 + 10 + 'px';
        petal.style.width = size;
        petal.style.height = size;
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.animationDuration = Math.random() * 4 + 4 + 's';
        petal.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(petal);
    }
}
createPetals();

function startApp() {
    document.getElementById('welcomeScreen').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('welcomeScreen').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
    }, 500);
}

function changeMood(mood) {
    const image = document.getElementById('moodImage');
    const greeting = document.getElementById('greeting');
    const adviceSection = document.getElementById('adviceSection');
    const adviceText = document.getElementById('adviceText');
    const actionContainer = document.getElementById('actionButtonContainer');

    const moods = {
        happy: {
            color: '#FFDE59',
            img: 'happy-face.jpg',
            text: 'Keep that energy up! ✨',
            sound: 'happy-sound.mp3',
            advice: 'You are glowing! Spread that joy today.'
        },
        sad: {
            color: '#4facfe',
            img: 'sad-face.jpg',
            text: 'It is okay to feel blue... 🧊',
            sound: 'sad-sound.mp3',
            advice: 'Take a slow breath. This feeling will pass.',
            action: { label: 'Play Pacman', link: 'https://www.google.com/logos/2010/pacman10-i.html' }
        },
        angry: {
            color: '#ff0844',
            img: 'angry-face.jpg',
            text: 'Take a deep breath... 😤',
            sound: 'angry-sound.mp3',
            advice: 'Let it out in the box above.',
            action: { label: 'De-stress Game', link: 'https://poki.com/en/g/block-pixels' }
        },
        annoyed: {
            color: '#ff922b',
            img: 'annoyed-face.jpg',
            text: 'Ugh, everything is just... a lot. 😒',
            sound: 'annoyed-sound.mp3',
            advice: 'Step away for 5 minutes. You deserve a reset.',
            action: { label: 'Chill Puzzle', link: 'https://www.jigsawplanet.com/' }
        },
        confused: {
            color: '#cc5de8',
            img: 'confused-face.jpg',
            text: 'Wait, what is going on? 🌀',
            sound: 'confused-sound.mp3',
            advice: 'Write it down — clarity comes when you slow down.',
            action: { label: 'Brain Teaser', link: 'https://www.lumosity.com/' }
        }
    };

    if (moods[mood]) {
        image.src = moods[mood].img;
        greeting.innerText = moods[mood].text;
        greeting.style.color = moods[mood].color;
        document.body.style.background = `radial-gradient(circle at center, #0b0b0b 20%, ${moods[mood].color} 200%)`;

        adviceSection.classList.remove('hidden');
        adviceText.innerT
    