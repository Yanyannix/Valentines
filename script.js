const noBtn = document.getElementById('noBtn');
const questionPage = document.getElementById('questionPage');
const finalPage = document.getElementById('finalPage');
const yesSound = document.getElementById('yesSound');

// Make NO button run away but stay inside the card
questionPage.addEventListener('mousemove', (e) => {
  const cardRect = questionPage.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const mouseX = e.clientX;
  const mouseY = e.clientY;

  const btnCenterX = btnRect.left + btnRect.width / 2;
  const btnCenterY = btnRect.top + btnRect.height / 2;

  const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

  if (distance < 90) {
    let newX = Math.random() * (cardRect.width - btnRect.width);
    let newY = Math.random() * (cardRect.height - btnRect.height);

    noBtn.style.position = 'absolute';
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
  }
});

// YES button → sound + final page
function sayYes() {
  if (yesSound) {
    yesSound.play();
  }

  questionPage.classList.add('hidden');
  finalPage.classList.remove('hidden');

  // Show sweet message
  const sweetMessage = document.getElementById('sweetMessage');
  sweetMessage.classList.remove('hidden');

  startHearts();
}



// Floating hearts celebration
function startHearts() {
  setInterval(() => {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-20px';
    heart.style.fontSize = Math.random() * 20 + 16 + 'px';
    heart.style.animation = 'floatUp 6s linear';
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }, 300);
}

// Heart animation
const style = document.createElement('style');
style.innerHTML = `
@keyframes floatUp {
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(-120vh); opacity: 0; }
}`;
document.head.appendChild(style);
