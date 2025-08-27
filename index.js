// Create starry background
function createStars() {
            const stars = document.querySelector('.stars');
            for (let i = 0; i < 200; i++) {
                const star = document.createElement('div');
                star.className = 'star';
                star.style.width = Math.random() * 3 + 'px';
                star.style.height = star.style.width;
                star.style.left = Math.random() * 100 + 'vw';
                star.style.top = Math.random() * 100 + 'vh';
                star.style.setProperty('--duration', Math.random() * 3 + 2 + 's');
                stars.appendChild(star);
            }
        }

        // Create floating hearts
        function createHeart() {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = Math.random() * 2 + 1 + 'rem';
            document.querySelector('.floating-hearts').appendChild(heart);

            setTimeout(() => heart.remove(), 4000);
        }

        // Create firework effect
        function createFirework(x, y) {
            const colors = ['#ff4d6d', '#ff8fa3', '#ff758f'];
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = x + 'px';
            firework.style.top = y + 'px';
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            document.querySelector('.special-effects').appendChild(firework);

            setTimeout(() => firework.remove(), 1000);
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            createStars();
            setInterval(createHeart, 300);

            const revealBtn = document.getElementById('revealBtn');
            const loveStory = document.getElementById('loveStory');

            revealBtn.addEventListener('click', (e) => {
                loveStory.classList.toggle('visible');
                
                // Create firework effect
                const rect = revealBtn.getBoundingClientRect();
                for (let i = 0; i < 10; i++) {
                    setTimeout(() => {
                        createFirework(
                            rect.left + Math.random() * rect.width,
                            rect.top + Math.random() * rect.height
                        );
                    }, i * 100);
                }

                if (loveStory.classList.contains('visible')) {
                    revealBtn.textContent = 'Close My Heart 💝';
                } else {
                    revealBtn.textContent = 'Open My Heart ❤️';
                }
            });

            // Interactive effects on mouse movement
            document.addEventListener('mousemove', (e) => {
                if (Math.random() < 0.1) {
                    createHeart();
                }

                const card = document.querySelector('.card');
                const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
                const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
                card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            });
        });