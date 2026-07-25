/* K-POP DEMON HUNTER - CORE APP STATE CONTROLLER */

class ApplicationController {
    constructor() {
        this.currentScreen = "screen-loading";
        this.selectedCharacter = null;
        this.activeLevel = 1;
        this.soundMuted = false;
        
        // Boss fight states during quiz intermissions
        this.bossActive = false;
        this.bossMaxHp = 100;
        this.bossHp = 100;
        this.bossLevel = 1;

        this.charactersDatabase = [
            {
                id: "kai",
                name: "KAI",
                role: "The Neon Beatmaker",
                desc: "Streetwear producer who codes electronic synthesizers. Channels heavy bass beats to crush shadow structures.",
                avatar: "🎧",
                themeClass: "pink-theme",
                ability: "Sonic Boom (SPACE)",
                abilityDesc: "Charges and releases a massive sonic frequency blast, vaporizing all demons currently on screen!",
                stats: { beats: "★★★★★", shield: "★★★☆☆", tempo: "★★★★☆" }
            },
            {
                id: "yuna",
                name: "YUNA",
                role: "The Celestial Diva",
                desc: "High-fashion idol whose cosmic vocals resonate across multiple dimensions. Casts divine energy grids.",
                avatar: "🌟",
                themeClass: "pink-theme",
                ability: "Astral Shield (SPACE)",
                abilityDesc: "Creates 2 unbreachable pink neon protective barriers. Totally blocks the next 2 demon breaches!",
                stats: { beats: "★★★☆☆", shield: "★★★★★", tempo: "★★★☆☆" }
            },
            {
                id: "jay",
                name: "JAY",
                role: "The Shadow Rapper",
                desc: "Underground techwear ninja who spits cybernetic rhyme schemes faster than uncorrupted master code.",
                avatar: "🌀",
                themeClass: "purple-theme",
                ability: "Chrono Flow (SPACE)",
                abilityDesc: "Launches a temporary cyber-hack, slowing down all falling demons by 65% for 8 full seconds!",
                stats: { beats: "★★★★☆", shield: "★★☆☆☆", tempo: "★★★★★" }
            }
        ];

        // Instantiate Canvas Engine
        this.game = new GameEngine("game-canvas");
    }

    init() {
        this.setupEventListeners();
        this.populateCharacterSelect();
        this.loadLeaderboards();
        this.emulateSystemBoot();
    }

    // Emulate a neat cyber boot sequence on startup
    emulateSystemBoot() {
        const bar = document.getElementById("loading-progress");
        let progress = 0;
        
        const loadInterval = setInterval(() => {
            progress += Math.floor(Math.random() * 15) + 5;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loadInterval);
                setTimeout(() => {
                    this.switchScreen("screen-menu");
                    // Enable music on first load
                    audio.playBGM('normal');
                    document.getElementById("global-header").classList.remove("hidden");
                }, 400);
            }
            if (bar) bar.style.width = `${progress}%`;
        }, 100);
    }

    // SCREEN ROUTING
    switchScreen(screenId) {
        // Hide all screen sections
        const allScreens = document.querySelectorAll(".screen");
        allScreens.forEach(s => {
            s.classList.remove("active");
            s.classList.add("hidden");
        });

        // Show new screen
        const target = document.getElementById(screenId);
        if (target) {
            target.classList.remove("hidden");
            // Trigger reflow to let transition register
            void target.offsetWidth;
            target.classList.add("active");
            this.currentScreen = screenId;
        }

        // Screen-specific triggers
        if (screenId === "screen-gameplay") {
            // Hide global navigation in arena to avoid distraction
            document.getElementById("global-header").classList.add("hidden");
        } else {
            document.getElementById("global-header").classList.remove("hidden");
            this.game.stop();
            
            if (screenId === "screen-menu") {
                audio.playBGM('normal');
            } else if (screenId === "screen-album") {
                cards.renderAlbum("all");
            }
        }
    }

    setupEventListeners() {
        // Global Logo home click
        document.getElementById("header-btn-logo").addEventListener('click', () => {
            this.switchScreen("screen-menu");
            audio.playSFX('combo');
        });

        // Navigation Header Buttons
        document.getElementById("nav-album-btn").addEventListener('click', () => {
            this.switchScreen("screen-album");
            audio.playSFX('combo');
        });
        document.getElementById("nav-leaderboard-btn").addEventListener('click', () => {
            this.switchScreen("screen-leaderboard");
            audio.playSFX('combo');
            this.renderLeaderboardTable();
        });

        // Toggle Sound Mute
        const muteBtn = document.getElementById("toggle-sound-btn");
        muteBtn.addEventListener('click', () => {
            const isMuted = audio.toggleMute();
            muteBtn.innerHTML = `<span class="icon">${isMuted ? "🔇" : "🔊"}</span>`;
            if (!isMuted) {
                // resume backing track
                const bgm = this.currentScreen === "screen-gameplay" && document.body.classList.contains("fever-active") ? "fever" : "normal";
                audio.playBGM(bgm);
            }
        });

        // Main Welcome Menu buttons
        document.getElementById("menu-play-btn").addEventListener('click', () => {
            this.switchScreen("screen-char-select");
            audio.playSFX('combo');
        });
        document.getElementById("menu-album-btn").addEventListener('click', () => {
            this.switchScreen("screen-album");
            audio.playSFX('combo');
        });
        document.getElementById("menu-leaderboard-btn").addEventListener('click', () => {
            this.switchScreen("screen-leaderboard");
            audio.playSFX('combo');
            this.renderLeaderboardTable();
        });
        document.getElementById("menu-help-btn").addEventListener('click', () => {
            this.switchScreen("screen-help");
            audio.playSFX('combo');
        });

        // Back-to-menu Buttons
        document.getElementById("char-back-btn").addEventListener('click', () => {
            this.switchScreen("screen-menu");
            audio.playSFX('combo');
        });
        document.getElementById("album-back-btn").addEventListener('click', () => {
            this.switchScreen("screen-menu");
            audio.playSFX('combo');
        });
        document.getElementById("leaderboard-back-btn").addEventListener('click', () => {
            this.switchScreen("screen-menu");
            audio.playSFX('combo');
        });
        document.getElementById("help-back-btn").addEventListener('click', () => {
            this.switchScreen("screen-menu");
            audio.playSFX('combo');
        });

        // Album Gacha Pack opening button
        document.getElementById("buy-pack-btn").addEventListener('click', () => {
            this.buyGachaBooster();
        });

        // Claim revealed Gacha Card
        document.getElementById("claim-card-btn").addEventListener('click', () => {
            document.getElementById("pack-opening-overlay").classList.add("hidden");
            cards.renderAlbum("all");
            audio.playSFX('correct');
        });

        // Album Filters
        document.getElementById("filter-all-btn").addEventListener('click', (e) => {
            this.setAlbumFilter(e.target, "all");
        });
        document.getElementById("filter-owned-btn").addEventListener('click', (e) => {
            this.setAlbumFilter(e.target, "owned");
        });
        document.getElementById("filter-locked-btn").addEventListener('click', (e) => {
            this.setAlbumFilter(e.target, "locked");
        });

        // High Score name register form submit
        document.getElementById("save-score-btn").addEventListener('click', () => {
            this.submitHighScore();
        });

        // KEYBOARD REGISTER LISTENER (Arena typing core)
        const inputField = document.getElementById("typing-field");
        inputField.addEventListener('input', (e) => {
            const rawValue = e.target.value;
            if (rawValue.length > 0) {
                const typedChar = rawValue[rawValue.length - 1];
                this.game.handleKeyPress(typedChar);
            }
        });

        // Spacebar activates active character Special Ability Power
        window.addEventListener('keydown', (e) => {
            if (this.currentScreen === "screen-gameplay" && e.code === "Space") {
                e.preventDefault(); // suppress page scroll
                this.game.executeSpecialAbility();
            }
        });

        // Hook game engine events
        this.game.onScoreChange = (score) => {
            document.getElementById("hud-score").textContent = score.toLocaleString().padStart(6, '0');
        };
        this.game.onComboChange = (combo) => {
            const display = document.getElementById("hud-combo");
            display.textContent = combo;
            
            // Highlight styling
            if (combo >= 10) {
                display.className = "stat-val id-text yellow-glow-text pulse-anim";
                document.getElementById("fever-hud").classList.remove("hidden");
            } else if (combo > 0) {
                display.className = "stat-val id-text glowing-cyan-text";
                document.getElementById("fever-hud").classList.add("hidden");
            } else {
                display.className = "stat-val id-text";
                document.getElementById("fever-hud").classList.add("hidden");
            }
        };
        this.game.onStarsChange = (starsCount) => {
            document.getElementById("hud-stars").textContent = `⭐ ${starsCount}`;
            this.showToast(`+${starsCount} Stars Earned! 🌟`);
        };
        this.game.onHpChange = (hp) => {
            const bar = document.getElementById("hud-hp-bar");
            if (bar) {
                bar.style.width = `${hp}%`;
                if (hp < 30) {
                    bar.style.background = "#ff0000";
                    bar.style.boxShadow = "0 0 10px #ff0000";
                } else {
                    bar.style.background = "linear-gradient(90deg, var(--neon-pink), var(--neon-purple))";
                    bar.style.boxShadow = "0 0 8px var(--neon-pink)";
                }
            }
        };
        this.game.onSpecialChange = (charge) => {
            const bar = document.getElementById("hero-ability-charge");
            const label = document.getElementById("ability-ready-text");
            if (bar) {
                bar.style.width = `${charge}%`;
                if (charge >= 100) {
                    bar.classList.add("ready");
                    if (label) {
                        label.textContent = "ABILITY READY! PRESS [SPACEBAR] NOW!";
                        label.style.color = "var(--neon-pink)";
                    }
                    audio.playSFX('ability_ready');
                } else {
                    bar.classList.remove("ready");
                    if (label) {
                        label.textContent = "CHARGE BY TYPING WORDS!";
                        label.style.color = "var(--text-muted)";
                    }
                }
            }
        };
        this.game.onBossTrigger = (currentLevel) => {
            this.triggerBossFight(currentLevel);
        };
        this.game.onGameOver = () => {
            this.triggerGameOver();
        };
    }

    // POPULATE CHARACTER CHOOSER GRID
    populateCharacterSelect() {
        const container = document.getElementById("char-selection-container");
        if (!container) return;

        container.innerHTML = "";

        this.charactersDatabase.forEach(char => {
            const card = document.createElement("div");
            card.className = `char-card ${char.themeClass}`;
            card.innerHTML = `
                <div class="char-avatar-container">${char.avatar}</div>
                <div class="char-info">
                    <h3 class="char-name">${char.name}</h3>
                    <div class="char-role">${char.role}</div>
                    <p class="char-desc">${char.desc}</p>
                    <div class="char-stats-summary">
                        <div class="stat-row"><span>BASS RYTHM</span><span>${char.stats.beats}</span></div>
                        <div class="stat-row"><span>SONIC SHIELD</span><span>${char.stats.shield}</span></div>
                        <div class="stat-row"><span>TEMPO FLOW</span><span>${char.stats.tempo}</span></div>
                    </div>
                    <div class="char-ability-tag">
                        <div class="char-ability-name">${char.ability}</div>
                        <div class="char-desc" style="margin-bottom:0; font-size:10px;">${char.abilityDesc}</div>
                    </div>
                </div>
            `;

            // Click selects and starts gameplay Level 1!
            card.addEventListener('click', () => {
                this.selectedCharacter = char;
                this.activeLevel = 1;
                this.startGameplay();
            });

            container.appendChild(card);
        });
    }

    // START ACTIVE GAMEPLAY
    startGameplay() {
        this.switchScreen("screen-gameplay");
        
        // Setup initial HUD fields
        document.getElementById("hud-score").textContent = "000,000";
        document.getElementById("hud-combo").textContent = "0";
        document.getElementById("hud-stars").textContent = "⭐ 0";
        document.getElementById("hud-hp-bar").style.width = "100%";
        document.getElementById("hud-level-num").textContent = this.activeLevel;
        document.getElementById("hero-ability-charge").style.width = "0%";
        
        // Character Panel
        document.getElementById("hero-portrait-avatar").textContent = this.selectedCharacter.avatar;
        document.getElementById("active-hero-name").textContent = this.selectedCharacter.name;
        document.getElementById("active-hero-special").textContent = `Specialty: ${this.selectedCharacter.ability}`;

        // Stop menu music, fire active beat
        audio.playBGM('normal');

        // Delay starting typing loop to let eyes adjust
        setTimeout(() => {
            this.game.start(this.selectedCharacter.id, this.activeLevel);
        }, 800);
    }

    // BOSTER PACK OPENING STORE LOGIC
    buyGachaBooster() {
        const cost = 100;
        
        // Verify points
        if (cards.getStars() < cost) {
            this.showToast("INSUFFICIENT STARS! Exorcise more demons to earn stars.");
            audio.playSFX('wrong');
            return;
        }

        // Deduct points
        cards.deductStars(cost);
        audio.playSFX('gacha_open');

        // Show rip animation overlay
        const overlay = document.getElementById("pack-opening-overlay");
        const rippingBox = document.getElementById("ripping-pack-box");
        const revealedWrapper = document.getElementById("revealed-card-wrapper");
        const cardSlot = document.getElementById("opened-card-slot");

        overlay.classList.remove("hidden");
        rippingBox.classList.remove("ripped");
        revealedWrapper.classList.add("hidden");

        // Click wrapper triggers tearing rip animation
        const triggerRip = () => {
            rippingBox.classList.add("ripped");
            audio.playSFX('explosion');

            // Pull card details from DB
            const drawnCard = cards.pullBoosterPack();

            setTimeout(() => {
                // Populate revealed card slot
                const cardMarkup = cards.createCardHTML(drawnCard, true);
                cardSlot.innerHTML = cardMarkup;
                
                // Keep card flipped in spot
                cardSlot.querySelector(".album-card-inner").classList.add("flipped");

                rippingBox.classList.add("hidden");
                revealedWrapper.classList.remove("hidden");
                this.showToast(`NEW CARD COLLECTED: ${drawnCard.name}! 🎴`);
            }, 1000);
        };

        // Attach one-off trigger
        rippingBox.onclick = triggerRip;
        // Auto trigger after 1.5s if they don't click
        setTimeout(() => {
            if (!rippingBox.classList.contains("ripped")) triggerRip();
        }, 1500);

        rippingBox.classList.remove("hidden");
    }

    setAlbumFilter(activeButton, filterMode) {
        // Toggle tab highlights
        const tabs = document.querySelectorAll(".filter-tab");
        tabs.forEach(t => t.classList.remove("active"));
        activeButton.classList.add("active");

        cards.renderAlbum(filterMode);
        audio.playSFX('combo');
    }

    // TRIVIA INTERMISSION BOSS encounters
    triggerBossFight(level) {
        this.bossActive = true;
        this.bossLevel = level;
        this.bossMaxHp = 50 + (level * 50); // 100hp lvl 1, 150 lvl 2
        this.bossHp = this.bossMaxHp;

        // Visuals
        const bossNameLabel = document.getElementById("boss-name");
        const bossAvatar = document.getElementById("boss-avatar-element");
        
        const bosses = [
            { name: "THE GLITCHED BEATMAKER", avatar: "👿" },
            { name: "SPECTRUM DRONE SKELETON", avatar: "💀" },
            { name: "CORRUPT FREQUENCY PHANTOM", avatar: "👻" },
            { name: "CYBER NETHER EMPEROR", avatar: "👹" },
            { name: "THE SILENT VOID DESTROYER", avatar: "👾" }
        ];

        const activeBoss = bosses[Math.min(4, level - 1)];
        bossNameLabel.textContent = activeBoss.name;
        bossAvatar.textContent = activeBoss.avatar;

        document.getElementById("boss-hp-bar").style.width = "100%";
        document.getElementById("quiz-feedback").classList.add("hidden");

        // Stop music, launch boss theme siren
        audio.stopBGM();
        audio.playSFX('damage');

        // Present screen overlay
        document.getElementById("screen-quiz").classList.remove("hidden");

        // Present first question
        this.presentNextQuizQuestion();
    }

    presentNextQuizQuestion() {
        const questionObj = quiz.getRandomQuestion();
        
        const qBox = document.getElementById("quiz-question-box");
        const optionsBox = document.getElementById("quiz-options-container");
        
        qBox.textContent = questionObj.question;
        optionsBox.innerHTML = "";

        // Fill button triggers
        questionObj.options.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.textContent = opt;
            
            btn.addEventListener('click', () => {
                this.evaluateQuizAnswer(btn, idx, questionObj);
            });

            optionsBox.appendChild(btn);
        });
    }

    evaluateQuizAnswer(selectedBtn, chosenIdx, questionObj) {
        const optionsBox = document.getElementById("quiz-options-container");
        const buttons = optionsBox.querySelectorAll(".option-btn");
        
        // Disable further clicking
        buttons.forEach(b => b.style.pointerEvents = "none");

        const feedbackBox = document.getElementById("quiz-feedback");
        const feedbackTitle = document.getElementById("quiz-feedback-title");
        const feedbackDesc = document.getElementById("quiz-feedback-desc");

        feedbackBox.classList.remove("hidden");

        if (chosenIdx === questionObj.answer) {
            // CORRECT! Deal 50 dmg to boss
            selectedBtn.classList.add("correct-choice");
            
            feedbackTitle.className = "feedback-title correct";
            feedbackTitle.textContent = "✅ CORRECT STABILIZATION!";
            feedbackDesc.textContent = questionObj.explanation;
            
            audio.playSFX('correct');

            this.bossHp = Math.max(0, this.bossHp - 50);
            document.getElementById("boss-hp-bar").style.width = `${(this.bossHp / this.bossMaxHp) * 100}%`;
        } else {
            // WRONG! Hero takes shield hit
            selectedBtn.classList.add("incorrect-choice");
            
            // Show correct answer in green too
            buttons[questionObj.answer].classList.add("correct-choice");

            feedbackTitle.className = "feedback-title wrong";
            feedbackTitle.textContent = "❌ SHIELD BREACH!";
            feedbackDesc.textContent = questionObj.explanation;

            audio.playSFX('wrong');

            // Take HP away from gameplay
            this.game.hp = Math.max(0, this.game.hp - 20);
            document.getElementById("hud-hp-bar").style.width = `${this.game.hp}%`;
        }

        // Delay checking state & transitions
        setTimeout(() => {
            if (this.game.hp <= 0) {
                // Quiz breach caused game over!
                document.getElementById("screen-quiz").classList.add("hidden");
                this.triggerGameOver();
            } else if (this.bossHp <= 0) {
                // Boss slain! Level Cleared!
                document.getElementById("screen-quiz").classList.add("hidden");
                this.clearCurrentLevel();
            } else {
                // Boss still has health, prompt next question
                feedbackBox.classList.add("hidden");
                this.presentNextQuizQuestion();
            }
        }, 3200);
    }

    clearCurrentLevel() {
        audio.playSFX('level_up');
        
        // Grant bonus level-clear points
        const bonusStars = 25 + (this.activeLevel * 10);
        cards.addStars(bonusStars);

        if (this.activeLevel === 5) {
            // BEAT GAME COMPLETELY!
            this.showToast("⭐ VICTORY! YOU CLEARED THE NEO-SEOUL NETWORK! ⭐");
            this.triggerGameCompleted();
        } else {
            this.activeLevel++;
            this.showToast(`STAGE ${this.activeLevel - 1} CLEARED! +${bonusStars} Stars Bonus!`);
            
            // Re-open Selection board to restart next level difficulty
            setTimeout(() => {
                this.switchScreen("screen-char-select");
            }, 1000);
        }
    }

    triggerGameOver() {
        this.game.stop();
        audio.stopBGM();
        audio.playSFX('wrong');

        this.showToast("ARENA SYSTEM CRASH: HEROS SHIELD DEACTIVATED.");
        
        // Show scoreboard
        this.switchScreen("screen-leaderboard");

        // Present input username card if score makes it to top
        const scoreboard = this.getLeaderboards();
        const qualifies = scoreboard.length < 5 || this.game.score > scoreboard[scoreboard.length - 1].score;

        if (qualifies && this.game.score > 0) {
            document.getElementById("new-high-score-form").classList.remove("hidden");
            document.getElementById("leaderboard-username-input").focus();
        } else {
            document.getElementById("new-high-score-form").classList.add("hidden");
        }
        this.renderLeaderboardTable();
    }

    triggerGameCompleted() {
        this.game.stop();
        audio.stopBGM();
        audio.playSFX('level_up');

        this.switchScreen("screen-leaderboard");

        const scoreboard = this.getLeaderboards();
        const qualifies = scoreboard.length < 5 || this.game.score > scoreboard[scoreboard.length - 1].score;

        if (qualifies) {
            document.getElementById("new-high-score-form").classList.remove("hidden");
            document.getElementById("leaderboard-username-input").focus();
        } else {
            document.getElementById("new-high-score-form").classList.add("hidden");
        }
        this.renderLeaderboardTable();
    }

    // LOCAL STORAGE HIGH SCORES LEADERBOARD LOGIC
    getLeaderboards() {
        const boardKey = "kpop_demon_hunter_leaderboards_v2";
        const stored = localStorage.getItem(boardKey);
        
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                return [];
            }
        } else {
            // Default mock entries
            const defaults = [
                { name: "RyujinExorcist", level: "STAGE 5", score: 125000 },
                { name: "SugaBeatDrop", level: "STAGE 4", score: 84000 },
                { name: "JeansNewBabe", level: "STAGE 3", score: 55000 },
                { name: "HypeBoyChaser", level: "STAGE 2", score: 28000 }
            ];
            localStorage.setItem(boardKey, JSON.stringify(defaults));
            return defaults;
        }
    }

    loadLeaderboards() {
        this.getLeaderboards(); // triggers default creation
    }

    submitHighScore() {
        const input = document.getElementById("leaderboard-username-input");
        const name = input.value.trim() || "Anonymous Hunter";
        
        const boardKey = "kpop_demon_hunter_leaderboards_v2";
        const board = this.getLeaderboards();
        
        board.push({
            name: name,
            level: `STAGE ${this.activeLevel}`,
            score: this.game.score
        });

        // Sort descending
        board.sort((a, b) => b.score - a.score);
        
        // Cap top 5
        const capped = board.slice(0, 5);
        localStorage.setItem(boardKey, JSON.stringify(capped));

        // UI Reset
        input.value = "";
        document.getElementById("new-high-score-form").classList.add("hidden");
        this.renderLeaderboardTable();
        audio.playSFX('correct');
    }

    renderLeaderboardTable() {
        const container = document.getElementById("leaderboard-rows-container");
        if (!container) return;

        container.innerHTML = "";
        const board = this.getLeaderboards();

        board.forEach((row, idx) => {
            const rowDiv = document.createElement("div");
            rowDiv.className = `leaderboard-row rank-${idx + 1}`;
            rowDiv.innerHTML = `
                <span class="row-rank-num">#${idx + 1}</span>
                <span class="row-name-text">${row.name}</span>
                <span class="row-level-num">${row.level}</span>
                <span class="row-score-val">${row.score.toLocaleString()}</span>
            `;
            container.appendChild(rowDiv);
        });
    }

    // TOAST NOTIFICATIONS
    showToast(msg) {
        const toast = document.getElementById("toast-notification");
        if (!toast) return;

        document.getElementById("toast-message").textContent = msg;
        toast.classList.remove("hidden");

        // Clear after 3 seconds
        if (this.toastTimeout) clearTimeout(this.toastTimeout);
        this.toastTimeout = setTimeout(() => {
            toast.classList.add("hidden");
        }, 3000);
    }
}

// Window load init
window.addEventListener('DOMContentLoaded', () => {
    window.app = new ApplicationController();
    window.app.init();
    cards.updateHeaderStats();
});
