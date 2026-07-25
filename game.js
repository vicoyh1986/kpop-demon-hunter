/* K-POP DEMON HUNTER - CANVAS GAME ENGINE */

class GameEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.isActive = false;
        
        // Game Settings
        this.defenseYOffset = 110; // safe zone buffer at the bottom
        this.demonSpawnRate = 2500; // ms between spawns (ramps up with level)
        this.levelSpeedModifier = 1.0;
        
        // Pools
        this.demons = [];
        this.projectiles = [];
        this.particles = [];
        this.shieldBubbles = 0; // Yuna's active shields
        this.slowMoActive = false;
        this.slowMoTimer = 0;

        // Mechanics
        this.targetDemon = null; // currently targeted demon
        this.wordsDatabase = {
            1: ["BTS", "BEAT", "IDOL", "SONG", "LOVE", "STAR", "DANCE", "RAP", "GLOW", "LIVE", "KPOP", "STAY", "ONCE", "ARMY", "CLAP", "SING", "BAND", "GIRL", "BOY", "CUTE", "WAVE"],
            2: ["STAGE", "CHORD", "DRUMS", "FANDOM", "MERCH", "LIGHT", "DREAM", "SHINE", "VOCAL", "STREAK", "FEVER", "COMBO", "ROOKIE", "MUSIC", "KOREA", "DEBUT", "CHAMP", "BEATS", "SEOUL", "FANS"],
            3: ["CHOREO", "OPPA", "UNNIE", "CHINGU", "DAEBAK", "HWAITING", "DYNAMITE", "BOOMBAYAH", "CONCERT", "FESTIVAL", "SYNTH", "RHYTHM", "HARMONY", "MELODY", "VIBRATO", "DANCING"],
            4: ["SUPERSTAR", "BLACKPINK", "STRAYKIDS", "NEWJEANS", "EXORCISM", "META", "SOUNDWAVE", "CYBER", "HOLOGRAM", "AEGIS", "PORTAL", "DEMONIC", "FREQUENCY", "AMPLITUDE"],
            5: ["MASTERPIECE", "LEGENDARY", "BEATMAKER", "CELESTIAL", "DIMENSIONAL", "K-EXORCIST", "SYNCHRONIZER", "MICROPHONE", "SPECTACULAR", "VIBRANT", "ULTRA-GLOW"]
        };
        
        this.lastSpawnTime = 0;
        this.screenShake = 0;

        // Callback hooks to app.js
        this.onScoreChange = null;
        this.onComboChange = null;
        this.onStarsChange = null;
        this.onHpChange = null;
        this.onSpecialChange = null;
        this.onBossTrigger = null;
        this.onLevelClear = null;
        this.onGameOver = null;

        // Resize bind
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    start(charId, levelNum) {
        this.isActive = true;
        this.selectedCharId = charId;
        this.level = levelNum;
        
        // Tuning difficulty
        this.levelSpeedModifier = 0.85 + (this.level * 0.15); // faster per level
        this.demonSpawnRate = Math.max(1200, 3000 - (this.level * 400)); // faster spawns

        // Reset stage pools
        this.demons = [];
        this.projectiles = [];
        this.particles = [];
        this.targetDemon = null;
        this.shieldBubbles = 0;
        this.slowMoActive = false;
        this.slowMoTimer = 0;
        
        // Reset counters
        this.score = 0;
        this.combo = 0;
        this.stars = 0;
        this.hp = 100;
        this.specialEnergy = 0;
        this.wordsClearedThisLevel = 0;
        this.totalWordsToClear = 10 + (this.level * 5); // 15 words for lvl 1, 20 for lvl 2, etc.

        this.resizeCanvas();
        this.lastSpawnTime = Date.now();
        
        // Focus keyboard field
        const inputField = document.getElementById("typing-field");
        if (inputField) {
            inputField.value = "";
            inputField.focus();
        }

        // Loop triggering
        requestAnimationFrame((time) => this.gameLoop(time));
    }

    stop() {
        this.isActive = false;
        this.targetDemon = null;
    }

    resizeCanvas() {
        const wrapper = document.getElementById("canvas-wrapper");
        if (wrapper && this.canvas) {
            this.canvas.width = wrapper.clientWidth;
            this.canvas.height = wrapper.clientHeight;
        }
    }

    spawnDemon() {
        const currentWords = this.wordsDatabase[Math.min(5, this.level)] || this.wordsDatabase[1];
        const randomWord = currentWords[Math.floor(Math.random() * currentWords.length)];
        
        // Prevent duplicate active words on screen to keep typing targets clear
        const activeWords = this.demons.map(d => d.word);
        if (activeWords.includes(randomWord)) return;

        // Choose random X coordinate safely inside canvas borders
        const widthBuffer = 100;
        const spawnX = widthBuffer + Math.random() * (this.canvas.width - widthBuffer * 2);
        
        // Demon graphic details
        const demonType = Math.floor(Math.random() * 4);
        const emojiAvatars = ["👾", "👿", "👻", "👹"];
        const colors = [
            "rgba(255, 0, 127, 1)",  // Neon Pink
            "rgba(0, 240, 255, 1)",  // Neon Cyan
            "rgba(157, 0, 255, 1)",  // Neon Purple
            "rgba(255, 94, 0, 1)"    // Neon Orange
        ];

        this.demons.push({
            id: Date.now() + Math.random(),
            x: spawnX,
            y: -20,
            word: randomWord,
            typedLength: 0,
            avatar: emojiAvatars[demonType],
            color: colors[demonType],
            speed: (0.4 + Math.random() * 0.4) * this.levelSpeedModifier,
            pulseTimer: Math.random() * 10,
            size: 30
        });
    }

    // TYPING REGISTER PROCESSOR
    handleKeyPress(char) {
        if (!this.isActive || this.demons.length === 0) return;

        const charLower = char.toLowerCase();

        // 1. If we ALREADY have a locked target
        if (this.targetDemon) {
            const nextCharInTarget = this.targetDemon.word[this.targetDemon.typedLength].toLowerCase();
            
            if (charLower === nextCharInTarget) {
                // Correct letter!
                this.targetDemon.typedLength++;
                this.fireProjectile(this.targetDemon);
                
                // If word is completely typed
                if (this.targetDemon.typedLength === this.targetDemon.word.length) {
                    this.killDemon(this.targetDemon);
                    this.targetDemon = null;
                }
            } else {
                this.triggerTypo();
            }
        } 
        // 2. No active target - search for matching starting letter
        else {
            let possibleMatches = this.demons.filter(d => d.word[0].toLowerCase() === charLower);
            
            if (possibleMatches.length > 0) {
                // Sort by lowest Y value (closest to bottom) to prioritize danger!
                possibleMatches.sort((a, b) => b.y - a.y);
                
                this.targetDemon = possibleMatches[0];
                this.targetDemon.typedLength = 1;
                this.fireProjectile(this.targetDemon);

                // If word is only 1 letter long (unlikely but safe)
                if (this.targetDemon.typedLength === this.targetDemon.word.length) {
                    this.killDemon(this.targetDemon);
                    this.targetDemon = null;
                }
            } else {
                this.triggerTypo();
            }
        }
    }

    triggerTypo() {
        this.combo = 0;
        document.body.classList.remove('fever-active');
        audio.playSFX('wrong');
        
        if (this.onComboChange) this.onComboChange(0);
        
        // Empty inputs
        const inputField = document.getElementById("typing-field");
        if (inputField) inputField.value = "";
    }

    // Fire soundwave projectile visual
    fireProjectile(target) {
        audio.playSFX('laser');
        this.projectiles.push({
            x: this.canvas.width / 2, // originates from center-bottom (character spot)
            y: this.canvas.height - 40,
            targetX: target.x,
            targetY: target.y,
            targetId: target.id,
            speed: 18,
            color: target.color,
            progress: 0
        });
    }

    killDemon(demon) {
        audio.playSFX('explosion');
        
        // Spawn particle blast
        this.spawnExplosionParticles(demon.x, demon.y, demon.color);

        // Remove from list
        this.demons = this.demons.filter(d => d.id !== demon.id);

        // Combo increments
        this.combo++;
        const isFever = this.combo >= 10;
        if (isFever) {
            document.body.classList.add('fever-active');
            audio.playBGM('fever');
        }

        // Stats multipliers
        const baseScore = demon.word.length * 10;
        const scoreGain = isFever ? baseScore * 2 : baseScore;
        const starGain = isFever ? 2 : 1;

        this.score += scoreGain;
        this.stars += starGain;
        this.wordsClearedThisLevel++;

        // Charge ability gauge (12% per word cleared)
        this.specialEnergy = Math.min(100, this.specialEnergy + 12);

        // Trigger updates
        if (this.onScoreChange) this.onScoreChange(this.score);
        if (this.onComboChange) this.onComboChange(this.combo);
        if (this.onStarsChange) this.onStarsChange(this.stars);
        if (this.onSpecialChange) this.onSpecialChange(this.specialEnergy);

        // Screen rumble
        this.screenShake = 8;

        // Check if level clear / Boss trigger conditions met!
        if (this.wordsClearedThisLevel >= this.totalWordsToClear) {
            this.stop();
            // Level clears on Level 5, else triggers Boss Pop Quiz!
            if (this.onBossTrigger) {
                this.onBossTrigger(this.level);
            }
        }
    }

    // ACTIVE CHARACTER SPECIAL MOVES
    executeSpecialAbility() {
        if (!this.isActive || this.specialEnergy < 100) return;

        this.specialEnergy = 0;
        if (this.onSpecialChange) this.onSpecialChange(0);

        audio.playSFX('level_up');
        this.screenShake = 25; // Massive screen shake

        switch (this.selectedCharId) {
            case 'kai': // SONIC BOOM - Clears screen
                this.demons.forEach(d => {
                    this.spawnExplosionParticles(d.x, d.y, "#ff007f");
                });
                const totalSlain = this.demons.length;
                this.score += totalSlain * 50;
                this.stars += totalSlain * 2;
                this.demons = [];
                this.targetDemon = null;

                if (this.onScoreChange) this.onScoreChange(this.score);
                if (this.onStarsChange) this.onStarsChange(this.stars);
                break;

            case 'yuna': // ASTRAL SHIELD - Blocks leaks
                this.shieldBubbles += 2;
                audio.playSFX('ability_ready');
                break;

            case 'jay': // CHRONO SLOW-MO - Slows time
                this.slowMoActive = true;
                this.slowMoTimer = 480; // ~8 seconds at 60fps
                break;
        }
    }

    spawnExplosionParticles(x, y, color) {
        const particleCount = 20;
        for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = 2 + Math.random() * 5;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                radius: 2 + Math.random() * 3,
                color: color,
                opacity: 1,
                decay: 0.02 + Math.random() * 0.03
            });
        }
    }

    // MAIN ANIMATING RENDER LOOP
    gameLoop(timestamp) {
        if (!this.isActive) return;

        const now = Date.now();

        // 1. Spawning Mechanics
        if (now - this.lastSpawnTime > this.demonSpawnRate) {
            this.spawnDemon();
            this.lastSpawnTime = now;
        }

        // 2. Slow-mo timer decrement
        if (this.slowMoActive) {
            this.slowMoTimer--;
            if (this.slowMoTimer <= 0) {
                this.slowMoActive = false;
            }
        }

        // 3. Setup Screen shake offsets
        let shakeX = 0;
        let shakeY = 0;
        if (this.screenShake > 0) {
            shakeX = (Math.random() * 2 - 1) * this.screenShake;
            shakeY = (Math.random() * 2 - 1) * this.screenShake;
            this.screenShake *= 0.9; // decay shake
            if (this.screenShake < 0.2) this.screenShake = 0;
        }

        // 4. Render Background clean
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.save();
        this.ctx.translate(shakeX, shakeY);

        // Draw dangerous Shield/Defense threshold boundary line at bottom
        const limitY = this.canvas.height - this.defenseYOffset;
        this.ctx.strokeStyle = "rgba(255, 0, 127, 0.4)";
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([8, 8]);
        this.ctx.beginPath();
        this.ctx.moveTo(0, limitY);
        this.ctx.lineTo(this.canvas.width, limitY);
        this.ctx.stroke();
        this.ctx.setLineDash([]);

        // Label for shield line
        this.ctx.fillStyle = "rgba(255, 0, 127, 0.6)";
        this.ctx.font = "bold 9px Rajdhani";
        this.ctx.fillText("SHIELD INTERFACE GRID", 20, limitY - 8);

        // Draw active shield count indicators
        if (this.shieldBubbles > 0) {
            this.ctx.strokeStyle = "var(--neon-cyan)";
            this.ctx.lineWidth = 4;
            this.ctx.shadowColor = "var(--neon-cyan)";
            this.ctx.shadowBlur = 15;
            this.ctx.beginPath();
            this.ctx.moveTo(0, limitY + 2);
            this.ctx.lineTo(this.canvas.width, limitY + 2);
            this.ctx.stroke();
            this.ctx.shadowBlur = 0; // reset
            this.ctx.fillStyle = "var(--neon-cyan)";
            this.ctx.fillText(`ACTIVE ASTRAL SHIELD GRID x${this.shieldBubbles}`, 20, limitY + 18);
        }

        // Draw Slow-mo screen tint
        if (this.slowMoActive) {
            this.ctx.fillStyle = "rgba(0, 240, 255, 0.05)";
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = "var(--neon-cyan)";
            this.ctx.fillText(`CHRONO TIME-WARP ACTIVE...`, this.canvas.width - 150, 20);
        }

        // 5. Update & Draw falling Demons
        for (let i = this.demons.length - 1; i >= 0; i--) {
            const demon = this.demons[i];
            
            // Apply coordinates
            const currentSpeed = this.slowMoActive ? demon.speed * 0.35 : demon.speed;
            demon.y += currentSpeed;
            demon.pulseTimer += 0.06;

            // Leak collision! Demon crosses shield boundary line
            if (demon.y >= limitY) {
                // Delete demon
                this.demons.splice(i, 1);
                
                // Reset target lock if targeted demon leaked
                if (this.targetDemon && this.targetDemon.id === demon.id) {
                    this.targetDemon = null;
                }

                if (this.shieldBubbles > 0) {
                    // Blocked!
                    this.shieldBubbles--;
                    audio.playSFX('combo');
                    this.spawnExplosionParticles(demon.x, limitY, "var(--neon-cyan)");
                } else {
                    // Damage taken
                    audio.playSFX('damage');
                    this.hp = Math.max(0, this.hp - 15);
                    this.combo = 0;
                    document.body.classList.remove('fever-active');
                    audio.playBGM('normal');

                    if (this.onHpChange) this.onHpChange(this.hp);
                    if (this.onComboChange) this.onComboChange(0);

                    if (this.hp <= 0) {
                        this.stop();
                        if (this.onGameOver) this.onGameOver();
                        return;
                    }
                }
                continue;
            }

            // Draw glowing demon body bubble
            const pulseSize = demon.size + Math.sin(demon.pulseTimer) * 3;
            
            this.ctx.shadowColor = demon.color;
            this.ctx.shadowBlur = 10;
            this.ctx.fillStyle = "rgba(10, 10, 26, 0.8)";
            this.ctx.strokeStyle = demon.color;
            this.ctx.lineWidth = 2;
            
            this.ctx.beginPath();
            this.ctx.arc(demon.x, demon.y, pulseSize, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.stroke();
            this.ctx.shadowBlur = 0;

            // Draw emoji avatar monster inside bubble
            this.ctx.fillStyle = "#fff";
            this.ctx.font = `${pulseSize * 1.1}px sans-serif`;
            this.ctx.textAlign = "center";
            this.ctx.textBaseline = "middle";
            this.ctx.fillText(demon.avatar, demon.x, demon.y);

            // Draw word above bubble
            this.ctx.font = "bold 15px Rajdhani";
            this.ctx.textBaseline = "bottom";
            
            const textY = demon.y - pulseSize - 8;
            
            // Core Word Render: Highlight typed portion in glowing green, un-typed in white/grey
            const word = demon.word;
            const typedPart = word.substring(0, demon.typedLength);
            const untypedPart = word.substring(demon.typedLength);

            const textWidth = this.ctx.measureText(word).width;
            let startX = demon.x - textWidth / 2;

            this.ctx.textAlign = "left";
            
            // Draw highlights
            if (typedPart.length > 0) {
                this.ctx.fillStyle = "var(--neon-green)";
                this.ctx.shadowColor = "var(--neon-green)";
                this.ctx.shadowBlur = 6;
                this.ctx.fillText(typedPart, startX, textY);
                this.ctx.shadowBlur = 0;
                startX += this.ctx.measureText(typedPart).width;
            }

            // Draw remainder text
            this.ctx.fillStyle = this.targetDemon && this.targetDemon.id === demon.id ? "#fff" : "var(--text-muted)";
            this.ctx.fillText(untypedPart, startX, textY);
        }

        // 6. Update & Draw soundwave projectles
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const p = this.projectiles[i];
            
            p.progress += p.speed;
            
            // Linear interpolate trajectory
            const totalDist = Math.hypot(p.targetX - p.x, p.targetY - p.y);
            const ratio = Math.min(1, p.progress / totalDist);

            const drawX = p.x + (p.targetX - p.x) * ratio;
            const drawY = p.y + (p.targetY - p.y) * ratio;

            // Draw energy soundwave sphere
            this.ctx.fillStyle = p.color;
            this.ctx.shadowColor = p.color;
            this.ctx.shadowBlur = 15;
            this.ctx.beginPath();
            this.ctx.arc(drawX, drawY, 6, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.shadowBlur = 0;

            // Delete once hits destination target
            if (ratio >= 1) {
                this.projectiles.splice(i, 1);
            }
        }

        // 7. Update & Draw floating particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.opacity -= p.decay;

            if (p.opacity <= 0) {
                this.particles.splice(i, 1);
                continue;
            }

            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = p.opacity;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.globalAlpha = 1.0; // reset
        }

        this.ctx.restore();

        // Recursively trigger next frame of loop
        requestAnimationFrame((time) => this.gameLoop(time));
    }
}
