/* K-POP DEMON HUNTER - COLLECTIBLE PHOTOCARD DATABASE & CONTROLLER */

class CardsEngine {
    constructor() {
        this.cardsDatabase = [
            {
                id: "kai_rookie",
                name: "Kai: Trainee Rookie",
                character: "Kai",
                rarity: "common",
                statType: "Synth Power",
                statVal: 15,
                avatar: "🎤",
                description: "Kai's official agency profile picture from his trainee days before the invasion."
            },
            {
                id: "kai_electric",
                name: "Kai: Neon Beats",
                character: "Kai",
                rarity: "rare",
                statType: "Bass Output",
                statVal: 45,
                avatar: "⚡",
                description: "Kai channeling pure pink electric waveforms into his holographic audio controller."
            },
            {
                id: "kai_gold",
                name: "Kai: Golden Producer",
                character: "Kai",
                rarity: "legendary",
                statType: "Ultimate Beats",
                statVal: 99,
                avatar: "🎧",
                description: "Extremely rare holographic print. Kai synthesizing uncorrupted Master Beats to restore Neo-Seoul."
            },
            {
                id: "yuna_pastel",
                name: "Yuna: Debut Stage",
                character: "Yuna",
                rarity: "common",
                statType: "Vocal Power",
                statVal: 12,
                avatar: "🌸",
                description: "Yuna performing in her beautiful pink pastel streetwear during her debut world tour."
            },
            {
                id: "yuna_prism",
                name: "Yuna: Moonlit Prism",
                character: "Yuna",
                rarity: "epic",
                statType: "Shield Absorb",
                statVal: 68,
                avatar: "🔮",
                description: "Yuna's celestial vocal waves warping reality to create solid crystal light defense grids."
            },
            {
                id: "yuna_astral",
                name: "Yuna: Divine Diva",
                character: "Yuna",
                rarity: "legendary",
                statType: "Super Resonance",
                statVal: 99,
                avatar: "🌟",
                description: "Legendary holographic card. Yuna's highest vocal registers piercing cyber-demon server mainframes."
            },
            {
                id: "jay_street",
                name: "Jay: Freestyle Alleys",
                character: "Jay",
                rarity: "common",
                statType: "Rhyme Flow",
                statVal: 18,
                avatar: "🔥",
                description: "Jay during an underground hip-hop freestyle battle in the neon alleyways of Seoul."
            },
            {
                id: "jay_ninja",
                name: "Jay: Cyber Ninja",
                character: "Jay",
                rarity: "epic",
                statType: "Tempo Slow-Mo",
                statVal: 72,
                avatar: "🕶️",
                description: "Jay wearing techwear stealth gear, hacking cyber-demon firewalls at high-speeds."
            },
            {
                id: "jay_chrono",
                name: "Jay: Speed Dimension",
                character: "Jay",
                rarity: "legendary",
                statType: "Time Distortion",
                statVal: 99,
                avatar: "🌀",
                description: "Ultra-rare glitch foil. Jay spitting fire verses so fast it literally slows down incoming portal waves."
            },
            {
                id: "agency_hq",
                name: "Exorcist Headquarters",
                character: "Agency",
                rarity: "common",
                statType: "Fortress Defense",
                statVal: 10,
                avatar: "🏢",
                description: "The glowing cyberpunk skyscraper holding the central music broadcast antenna."
            },
            {
                id: "agency_stick",
                name: "Neon Pink Hammer stick",
                character: "Agency",
                rarity: "rare",
                statType: "Glow Brightness",
                statVal: 40,
                avatar: "🚨",
                description: "The official glowing neon Hammer Lightstick. Shaking it releases uncorrupted wave energy."
            },
            {
                id: "agency_disc",
                name: "Uncorrupted Vinyl",
                character: "Agency",
                rarity: "epic",
                statType: "Core Fidelity",
                statVal: 75,
                avatar: "📀",
                description: "A legendary solid-gold record. Playing it cleanses all localized dark-malware code."
            }
        ];

        this.inventoryKey = "kpop_demon_hunter_photocards_v2";
        this.starsKey = "kpop_demon_hunter_stars_v2";
        this.ownedCardIds = [];
        this.starsCount = 0;
        
        this.loadFromStorage();
    }

    // Storage interactions
    loadFromStorage() {
        const storedInventory = localStorage.getItem(this.inventoryKey);
        if (storedInventory) {
            try {
                this.ownedCardIds = JSON.parse(storedInventory);
            } catch (e) {
                this.ownedCardIds = [];
            }
        } else {
            // First time player gets rookie Kai as starter!
            this.ownedCardIds = ["kai_rookie"];
            this.saveToStorage();
        }

        const storedStars = localStorage.getItem(this.starsKey);
        this.starsCount = storedStars ? parseInt(storedStars, 10) : 150; // Give 150 starter stars (enough for 1 booster!)
    }

    saveToStorage() {
        localStorage.setItem(this.inventoryKey, JSON.stringify(this.ownedCardIds));
        localStorage.setItem(this.starsKey, this.starsCount.toString());
    }

    getStars() {
        return this.starsCount;
    }

    addStars(amount) {
        this.starsCount += amount;
        this.saveToStorage();
        this.updateHeaderStats();
    }

    deductStars(amount) {
        if (this.starsCount >= amount) {
            this.starsCount -= amount;
            this.saveToStorage();
            this.updateHeaderStats();
            return true;
        }
        return false;
    }

    // UI Updates
    updateHeaderStats() {
        const globalDisplay = document.getElementById("star-count-display");
        const albumDisplay = document.getElementById("album-star-count");
        if (globalDisplay) globalDisplay.textContent = this.starsCount;
        if (albumDisplay) albumDisplay.textContent = this.starsCount;
    }

    // Draw Gacha Card pack logic
    pullBoosterPack() {
        const roll = Math.random() * 100;
        let selectedRarity = "common";

        if (roll < 5) {
            selectedRarity = "legendary"; // 5% Legendary
        } else if (roll < 20) {
            selectedRarity = "epic";      // 15% Epic
        } else if (roll < 50) {
            selectedRarity = "rare";      // 30% Rare
        } else {
            selectedRarity = "common";    // 50% Common
        }

        // Filter cards in database by chosen rarity
        const eligibleCards = this.cardsDatabase.filter(c => c.rarity === selectedRarity);
        const drawnCard = eligibleCards[Math.floor(Math.random() * eligibleCards.length)];

        // Add to owned inventory if not already present
        if (!this.ownedCardIds.includes(drawnCard.id)) {
            this.ownedCardIds.push(drawnCard.id);
            this.saveToStorage();
        }

        return drawnCard;
    }

    getCollectionPercentage() {
        const total = this.cardsDatabase.length;
        const owned = this.ownedCardIds.length;
        return {
            owned: owned,
            total: total,
            percent: Math.round((owned / total) * 100)
        };
    }

    // Renders a single photocard card HTML
    createCardHTML(cardData, isOwned) {
        const rarityClass = `rarity-${cardData.rarity}`;
        const badgeClass = `bg-${cardData.rarity}`;
        const starsSymbol = cardData.rarity === 'legendary' ? '⭐⭐⭐⭐⭐' : 
                            cardData.rarity === 'epic' ? '⭐⭐⭐⭐' : 
                            cardData.rarity === 'rare' ? '⭐⭐⭐' : '⭐⭐';

        return `
            <div class="album-card-wrapper ${isOwned ? '' : 'locked-greyout'}" data-card-id="${cardData.id}">
                <div class="album-card-inner">
                    <!-- Front face of card (Always shown for owned cards in flip grid, flipped if clicked) -->
                    <div class="card-front ${rarityClass}">
                        ${cardData.rarity === 'legendary' ? '<div class="holo-shine"></div>' : ''}
                        <div class="card-image-box">
                            <span class="card-stars-label">${starsSymbol}</span>
                            <span class="card-character-avatar">${cardData.avatar}</span>
                            <span class="card-rarity-badge ${badgeClass}">${cardData.rarity}</span>
                        </div>
                        <div class="card-details">
                            <h4 class="card-title-text">${cardData.name}</h4>
                            <p class="card-subtitle-text">${cardData.description}</p>
                            <div class="card-stat-mini-row">
                                <span>${cardData.statType}</span>
                                <span>+${cardData.statVal}</span>
                            </div>
                        </div>
                    </div>
                    <!-- Back face of card (Locked placeholder or card back branding) -->
                    <div class="card-back">
                        <div class="card-back-pattern">
                            ${isOwned ? '🎧' : '🔒'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Render entire collection grid in album screen
    renderAlbum(filterType = "all") {
        const container = document.getElementById("photocard-album-grid");
        if (!container) return;

        container.innerHTML = "";
        
        this.cardsDatabase.forEach(card => {
            const isOwned = this.ownedCardIds.includes(card.id);
            
            // Filter evaluations
            if (filterType === "owned" && !isOwned) return;
            if (filterType === "locked" && isOwned) return;

            const cardMarkup = this.createCardHTML(card, isOwned);
            
            // Append to DOM as a element node so we can attach events easily
            const tempDiv = document.createElement("div");
            tempDiv.innerHTML = cardMarkup.trim();
            const cardElement = tempDiv.firstChild;

            // Clicking an owned card triggers standard 3D flip inspection!
            if (isOwned) {
                const innerElement = cardElement.querySelector('.album-card-inner');
                // Flip default front to back or back to front!
                innerElement.classList.add('flipped'); // Show front face by default
                
                cardElement.addEventListener('click', () => {
                    innerElement.classList.toggle('flipped');
                    audio.playSFX('combo');
                });
            }

            container.appendChild(cardElement);
        });

        // Update percentage score label
        const stats = this.getCollectionPercentage();
        const statsLabel = document.getElementById("album-collection-rate");
        if (statsLabel) {
            statsLabel.innerHTML = `<span class="cyan-text">${stats.percent}%</span> (${stats.owned} / ${stats.total})`;
        }
    }
}

// Instantiate global cards engine
const cards = new CardsEngine();
