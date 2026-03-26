 constplayers = [
            { name: 'Abdullah Meer', pos: 'GK', age: 16, jersey: 1, img: 'Abdullah Meer.jpg', goals: 0, assists: 0, apps: 18, rating: 91, skills: [['Reflexes', 92], ['Distribution', 80], ['Positioning', 89], ['Command', 87]], category: 'goalkeeper' },
            { name: 'Shakir Hussain', pos: 'CB', age: 19, jersey: 2, img: 'shakir.png', goals: 3, assists: 2, apps: 17, rating: 85, skills: [['Pace', 84], ['Tackling', 83], ['Crossing', 80], ['Stamina', 88]], category: 'defender' },
            { name: 'Muhammad Akmal', pos: 'CB', age: 19, jersey: 5, img: 'akmal.png', goals: 1, assists: 3, apps: 16, rating: 88, skills: [['Heading', 90], ['Tackling', 92], ['Strength', 89], ['Positioning', 88]], category: 'defender' },
            { name: 'Abbas Fayyaz', pos: 'LB', age: 18, jersey: 4, img: 'Abbas.png', goals: 2, assists: 3, apps: 15, rating: 86, skills: [['Heading', 88], ['Tackling', 90], ['Strength', 87], ['Composure', 84]], category: 'defender' },
            { name: 'Ansar Bahadur', pos: 'RB', age: 22, jersey: 6, img: 'ansar.jpg', goals: 2, assists: 5, apps: 17, rating: 87, skills: [['Pace', 86], ['Tackling', 85], ['Crossing', 84], ['Vision', 80]], category: 'defender' },
            { name: 'Hasnain', pos: 'CDM', age: 28, jersey: 8, img: 'hasnin.jpg', goals: 4, assists: 9, apps: 16, rating: 84, skills: [['Passing', 86], ['Stamina', 88], ['Tackling', 82], ['Vision', 84]], category: 'midfielder' },
            { name: 'Muhammad Ajmal', pos: 'CAM', age: 22, jersey: 6, img: 'Ajmal.jpg', goals: 12, assists: 8, apps: 18, rating: 91, skills: [['Shooting', 88], ['Passing', 90], ['Dribbling', 86], ['Vision', 91]], category: 'midfielder' },
            { name: 'Sharafat Ali', pos: 'CM', age: 23, jersey: 10, img: 'sharafat.png', goals: 6, assists: 11, apps: 17, rating: 90, skills: [['Passing', 92], ['Dribbling', 88], ['Vision', 93], ['Shooting', 82]], category: 'midfielder' },
            { name: 'Kifayat Ali', pos: 'LM', age: 16, jersey: 18, img: 'kifayat.jpg', goals: 5, assists: 11, apps: 17, rating: 80, skills: [['Passing', 92], ['Dribbling', 88], ['Vision', 93], ['Shooting', 82]], category: 'midfielder' },
            { name: 'Raza Ali', pos: 'RM', age: 23, jersey: 11, img: 'raza.jpg', goals: 4, assists: 4, apps: 17, rating: 70, skills: [['Passing', 92], ['Dribbling', 88], ['Vision', 93], ['Shooting', 82]], category: 'midfielder' },
            { name: 'Yasoob Ali', pos: 'RW', age: 19, jersey: 7, img: 'yasoob.png', goals: 8, assists: 6, apps: 15, rating: 86, skills: [['Pace', 90], ['Dribbling', 87], ['Crossing', 85], ['Shooting', 80]], category: 'forward' },
            { name: 'Kacho Younus', pos: 'LW', age: 22, jersey: 36, img: 'younus.jpeg', goals: 8, assists: 6, apps: 15, rating: 86, skills: [['Pace', 90], ['Dribbling', 87], ['Crossing', 85], ['Shooting', 80]], category: 'forward' },
            { name: 'Danish Ali', pos: 'ST', age: 19, jersey: 9, img: 'danish.png', goals: 10, assists: 5, apps: 17, rating: 89, skills: [['Finishing', 91], ['Heading', 85], ['Strength', 82], ['Positioning', 88]], category: 'forward' },
            { name: 'Shameem Abbas', pos: 'ST', age: 24, jersey: 39, img: 'shameem.jpg', goals: 7, assists: 5, apps: 17, rating: 80, skills: [['Finishing', 88], ['Heading', 85], ['Strength', 82], ['Positioning', 88]], category: 'forward' },
            { name: 'Nadeem Abbas', pos: 'CF', age: 19, jersey: 11, img: 'nadeem.png', goals: 7, assists: 8, apps: 14, rating: 85, skills: [['Pace', 92], ['Dribbling', 89], ['Crossing', 82], ['Shooting', 78]], category: 'forward' }
        ];
        function renderCards() {
            const container = document.getElementById('playersGrid');
            container.innerHTML = '';
            players.forEach((p, idx) => {
                const card = document.createElement('div');
                card.className = 'player-card reveal-on-scroll';
                card.setAttribute('data-pos', p.category);
                card.setAttribute('onclick', `openPlayerModal(${idx})`);
                card.innerHTML = `
                    <div class="player-avatar-new">
                        <img src="${p.img}" alt="${p.name}" onerror="this.src='https://placehold.co/400x400/046A38/D4AF37?text=${p.name.charAt(0)}'">
                        <div class="player-jersey-badge">${p.jersey}</div>
                        <div class="player-pos-floating">${p.pos.split(' ')[0]}</div>
                    </div>
                    <div class="player-card-body">
                        <h4>${p.name}</h4>
                       
                        <div class="player-stats-mini">
                            <div class="mini-stat"><span>${p.goals}</span><small>GOALS</small></div>
                            <div class="mini-stat"><span>${p.assists}</span><small>ASSISTS</small></div>
                            <div class="mini-stat"><span>${p.rating}</span><small>RATING</small></div>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });

            // Initialize scroll animation after cards are rendered
            initScrollAnimation();
        }

        // ========== SCROLL ANIMATION FUNCTION ==========
        function initScrollAnimation() {
            const revealElements = document.querySelectorAll('.reveal-on-scroll');

            const checkReveal = () => {
                const windowHeight = window.innerHeight;
                const revealThreshold = 120;

                revealElements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = elementTop < windowHeight - revealThreshold;

                    if (elementVisible) {
                        element.classList.add('revealed');
                    }
                });
            };

            // Initial check
            checkReveal();

            // Check on scroll
            window.addEventListener('scroll', checkReveal);
        }
        // =============================================

        function openPlayerModal(idx) {
            const p = players[idx];
            document.getElementById('modalImg').src = p.img;
            document.getElementById('modalJersey').textContent = p.jersey;
            document.getElementById('modalName').textContent = p.name;
            document.getElementById('modalPos').textContent = p.pos;
            document.getElementById('mGoals').textContent = p.goals;
            document.getElementById('mAssists').textContent = p.assists;
            document.getElementById('mApps').textContent = p.apps;
            document.getElementById('mRating').textContent = p.rating;
            const container = document.getElementById('skillBarsContainer');
            container.innerHTML = '';
            p.skills.forEach(([label, val]) => {
                container.innerHTML += `<div class="skill-bar-row"><div class="skill-bar-label">${label}</div><div class="skill-bar-track"><div class="skill-bar-fill" style="width:0" data-val="${val}"></div></div><div class="skill-bar-val">${val}</div></div>`;
            });
            document.getElementById('playerModal').classList.add('open');
            setTimeout(() => {
                document.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    bar.style.width = bar.dataset.val + '%';
                });
            }, 100);
        }

        function closeModal() {
            document.getElementById('playerModal').classList.remove('open');
        }

        document.getElementById('playerModal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('playerModal')) closeModal();
        });

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                document.querySelectorAll('.player-card').forEach(card => {
                    if (filter === 'all' || card.dataset.pos === filter) card.classList.remove('hidden');
                    else card.classList.add('hidden');
                });
            });
        });

        window.addEventListener('scroll', () => {
            const header = document.getElementById('premiumHeader');
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        });

        consthamburger = document.getElementById('hamburgerPremium');
        constnavMenu = document.getElementById('navLinksPremium');
        hamburger.addEventListener('click', () => {
            if (navMenu.style.display === 'flex') navMenu.style.display = 'none';
            else {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '80px';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.background = 'white';
                navMenu.style.padding = '30px';
                navMenu.style.gap = '20px';
                navMenu.style.zIndex = '999';
            }
        });

        const darkToggle = document.getElementById('darkModeToggle');
        darkToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const icon = darkToggle.querySelector('i');
            if (document.body.classList.contains('dark-mode')) icon.classList.replace('fa-moon', 'fa-sun');
            else icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode') ? 'on' : 'off');
        });

        // Default dark mode ON
        document.body.classList.add('dark-mode');
        const darkIcon = document.querySelector('#darkModeToggle i');
        if (darkIcon) darkIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('darkMode', 'on');

        // Render cards on load
        renderCards();
   
        const players = [
            { name: 'Abdullah Meer', pos: 'GK', age: 16, jersey: 1, img: 'Abdullah Meer.jpg', goals: 0, assists: 0, apps: 18, rating: 91, skills: [['Reflexes', 92], ['Distribution', 80], ['Positioning', 89], ['Command', 87]], category: 'goalkeeper' },
            { name: 'Shakir Hussain', pos: 'CB', age: 19, jersey: 2, img: 'shakir.png', goals: 3, assists: 2, apps: 17, rating: 85, skills: [['Pace', 84], ['Tackling', 83], ['Crossing', 80], ['Stamina', 88]], category: 'defender' },
            { name: 'Muhammad Akmal', pos: 'CB', age: 19, jersey: 5, img: 'akmal.png', goals: 1, assists: 3, apps: 16, rating: 88, skills: [['Heading', 90], ['Tackling', 92], ['Strength', 89], ['Positioning', 88]], category: 'defender' },
            { name: 'Abbas Fayyaz', pos: 'LB', age: 18, jersey: 4, img: 'Abbas.png', goals: 2, assists: 3, apps: 15, rating: 86, skills: [['Heading', 88], ['Tackling', 90], ['Strength', 87], ['Composure', 84]], category: 'defender' },
            { name: 'Ansar Bahadur', pos: 'RB', age: 22, jersey: 6, img: 'ansar.jpg', goals: 2, assists: 5, apps: 17, rating: 87, skills: [['Pace', 86], ['Tackling', 85], ['Crossing', 84], ['Vision', 80]], category: 'defender' },
            { name: 'Hasnain', pos: 'CDM', age: 28, jersey: 8, img: 'hasnin.jpg', goals: 4, assists: 9, apps: 16, rating: 84, skills: [['Passing', 86], ['Stamina', 88], ['Tackling', 82], ['Vision', 84]], category: 'midfielder' },
            { name: 'Muhammad Ajmal', pos: 'CAM', age: 22, jersey: 6, img: 'Ajmal.jpg', goals: 12, assists: 8, apps: 18, rating: 91, skills: [['Shooting', 88], ['Passing', 90], ['Dribbling', 86], ['Vision', 91]], category: 'midfielder' },
            { name: 'Sharafat Ali', pos: 'CM', age: 23, jersey: 10, img: 'sharafat.png', goals: 6, assists: 11, apps: 17, rating: 90, skills: [['Passing', 92], ['Dribbling', 88], ['Vision', 93], ['Shooting', 82]], category: 'midfielder' },
            { name: 'Kifayat Ali', pos: 'LM', age: 16, jersey: 18, img: 'kifayat.jpg', goals: 5, assists: 11, apps: 17, rating: 80, skills: [['Passing', 92], ['Dribbling', 88], ['Vision', 93], ['Shooting', 82]], category: 'midfielder' },
            { name: 'Raza Ali', pos: 'RM', age: 23, jersey: 11, img: 'raza.jpg', goals: 4, assists: 4, apps: 17, rating: 70, skills: [['Passing', 92], ['Dribbling', 88], ['Vision', 93], ['Shooting', 82]], category: 'midfielder' },
            { name: 'Yasoob Ali', pos: 'RW', age: 19, jersey: 7, img: 'yasoob.png', goals: 8, assists: 6, apps: 15, rating: 86, skills: [['Pace', 90], ['Dribbling', 87], ['Crossing', 85], ['Shooting', 80]], category: 'forward' },
            { name: 'Kacho Younus', pos: 'LW', age: 22, jersey: 36, img: 'younus.jpeg', goals: 8, assists: 6, apps: 15, rating: 86, skills: [['Pace', 90], ['Dribbling', 87], ['Crossing', 85], ['Shooting', 80]], category: 'forward' },
            { name: 'Danish Ali', pos: 'ST', age: 19, jersey: 9, img: 'danish.png', goals: 10, assists: 5, apps: 17, rating: 89, skills: [['Finishing', 91], ['Heading', 85], ['Strength', 82], ['Positioning', 88]], category: 'forward' },
            { name: 'Shameem Abbas', pos: 'ST', age: 24, jersey: 39, img: 'shameem.jpg', goals: 7, assists: 5, apps: 17, rating: 80, skills: [['Finishing', 88], ['Heading', 85], ['Strength', 82], ['Positioning', 88]], category: 'forward' },
            { name: 'Nadeem Abbas', pos: 'CF', age: 19, jersey: 11, img: 'nadeem.png', goals: 7, assists: 8, apps: 14, rating: 85, skills: [['Pace', 92], ['Dribbling', 89], ['Crossing', 82], ['Shooting', 78]], category: 'forward' }
        ];
        function renderCards() {
            const container = document.getElementById('playersGrid');
            container.innerHTML = '';
            players.forEach((p, idx) => {
                const card = document.createElement('div');
                card.className = 'player-card reveal-on-scroll';
                card.setAttribute('data-pos', p.category);
                card.setAttribute('onclick', `openPlayerModal(${idx})`);
                card.innerHTML = `
                    <div class="player-avatar-new">
                        <img src="${p.img}" alt="${p.name}" onerror="this.src='https://placehold.co/400x400/046A38/D4AF37?text=${p.name.charAt(0)}'">
                        <div class="player-jersey-badge">${p.jersey}</div>
                        <div class="player-pos-floating">${p.pos.split(' ')[0]}</div>
                    </div>
                    <div class="player-card-body">
                        <h4>${p.name}</h4>
                       
                        <div class="player-stats-mini">
                            <div class="mini-stat"><span>${p.goals}</span><small>GOALS</small></div>
                            <div class="mini-stat"><span>${p.assists}</span><small>ASSISTS</small></div>
                            <div class="mini-stat"><span>${p.rating}</span><small>RATING</small></div>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });

            // Initialize scroll animation after cards are rendered
            initScrollAnimation();
        }

        // ========== SCROLL ANIMATION FUNCTION ==========
        function initScrollAnimation() {
            const revealElements = document.querySelectorAll('.reveal-on-scroll');

            const checkReveal = () => {
                const windowHeight = window.innerHeight;
                const revealThreshold = 120;

                revealElements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = elementTop < windowHeight - revealThreshold;

                    if (elementVisible) {
                        element.classList.add('revealed');
                    }
                });
            };

            // Initial check
            checkReveal();

            // Check on scroll
            window.addEventListener('scroll', checkReveal);
        }
        // =============================================

        function openPlayerModal(idx) {
            const p = players[idx];
            document.getElementById('modalImg').src = p.img;
            document.getElementById('modalJersey').textContent = p.jersey;
            document.getElementById('modalName').textContent = p.name;
            document.getElementById('modalPos').textContent = p.pos;
            document.getElementById('mGoals').textContent = p.goals;
            document.getElementById('mAssists').textContent = p.assists;
            document.getElementById('mApps').textContent = p.apps;
            document.getElementById('mRating').textContent = p.rating;
            const container = document.getElementById('skillBarsContainer');
            container.innerHTML = '';
            p.skills.forEach(([label, val]) => {
                container.innerHTML += `<div class="skill-bar-row"><div class="skill-bar-label">${label}</div><div class="skill-bar-track"><div class="skill-bar-fill" style="width:0" data-val="${val}"></div></div><div class="skill-bar-val">${val}</div></div>`;
            });
            document.getElementById('playerModal').classList.add('open');
            setTimeout(() => {
                document.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    bar.style.width = bar.dataset.val + '%';
                });
            }, 100);
        }

        function closeModal() {
            document.getElementById('playerModal').classList.remove('open');
        }

        document.getElementById('playerModal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('playerModal')) closeModal();
        });

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                document.querySelectorAll('.player-card').forEach(card => {
                    if (filter === 'all' || card.dataset.pos === filter) card.classList.remove('hidden');
                    else card.classList.add('hidden');
                });
            });
        });

        window.addEventListener('scroll', () => {
            const header = document.getElementById('premiumHeader');
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        });

        const hamburger = document.getElementById('hamburgerPremium');
        const navMenu = document.getElementById('navLinksPremium');
        hamburger.addEventListener('click', () => {
            if (navMenu.style.display === 'flex') navMenu.style.display = 'none';
            else {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '80px';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.background = 'white';
                navMenu.style.padding = '30px';
                navMenu.style.gap = '20px';
                navMenu.style.zIndex = '999';
            }
        });

        constdarkToggle = document.getElementById('darkModeToggle');
        darkToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const icon = darkToggle.querySelector('i');
            if (document.body.classList.contains('dark-mode')) icon.classList.replace('fa-moon', 'fa-sun');
            else icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode') ? 'on' : 'off');
        });

        // Default dark mode ON
        document.body.classList.add('dark-mode');
        constdarkIcon = document.querySelector('#darkModeToggle i');
        if (darkIcon) darkIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('darkMode', 'on');

        // Render cards on load
        renderCards();
