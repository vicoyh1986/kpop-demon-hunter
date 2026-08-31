/* K-POP DEMON HUNTER - TRIVIA QUIZ ENGINE DATA & CONTROLLER */

class QuizEngine {
    constructor() {
        this.questions = [
            {
                question: "Which legendary K-Pop boy group sings the record-breaking hit song 'Dynamite'?",
                options: ["EXO", "Stray Kids", "BTS", "SEVENTEEN"],
                answer: 2,
                explanation: "BTS released 'Dynamite' in 2020, becoming their first-ever number-one single on the Billboard Hot 100!"
            },
            {
                question: "What is the name of BLACKPINK's explosive 2016 debut song?",
                options: ["Boombayah", "Lovesick Girls", "How You Like That", "Pink Venom"],
                answer: 0,
                explanation: "'Boombayah' was part of their debut album 'Square One' and became an instant international sensation."
            },
            {
                question: "What does the popular Korean slang word 'Daebak' (대박) mean in K-Pop culture?",
                options: ["Thank you", "Awesome / Amazing!", "Goodbye", "Excuse me"],
                answer: 1,
                explanation: "'Daebak' is used to express excitement or when something is incredibly awesome or successful."
            },
            {
                question: "Which rookie K-Pop girl group is famous for members Minji, Hanni, Danielle, Haerin, and Hyein?",
                options: ["TWICE", "ITZY", "NewJeans", "LE SSERAFIM"],
                answer: 2,
                explanation: "NewJeans debuted in 2022 and quickly dominated global charts with hits like 'Hype Boy', 'OMG', and 'Super Shy'."
            },
            {
                question: "What is the name of the official fandom for the group BTS?",
                options: ["BLINK", "ARMY", "STAY", "ONCE"],
                answer: 1,
                explanation: "BTS fans are called 'ARMY', which stands for 'Adorable Representative M.C. for Youth'."
            },
            {
                question: "What is the official fandom name for BLACKPINK?",
                options: ["MIDZY", "MY", "BLINK", "Reveluv"],
                answer: 2,
                explanation: "BLACKPINK fans are called 'BLINK'—a portmanteau of the words 'BLack' and 'pINK'."
            },
            {
                question: "Which high-energy K-Pop boy group is famous for songs like 'God's Menu', 'Maniac', and 'S-Class'?",
                options: ["Stray Kids", "TXT", "NCT 127", "ATEEZ"],
                answer: 0,
                explanation: "Stray Kids, formed by JYP Entertainment, are famous for self-producing their loud, highly addictive electronic 'noise-music' style!"
            },
            {
                question: "In K-Pop terminology, what does the word 'Maknae' (막내) refer to?",
                options: ["The leader of the group", "The main dancer", "The youngest member", "The best vocalist"],
                answer: 2,
                explanation: "'Maknae' is the Korean term for the youngest sibling or, in K-Pop, the youngest member of a band."
            },
            {
                question: "What does 'Fighting!' (hwaiting) mean in Korean pop culture?",
                options: ["Let's fight!", "Go for it / Good luck!", "Stop singing", "I am tired"],
                answer: 1,
                explanation: "'Fighting!' is a major cheer of encouragement used to support friends, idols, or yourself before a big challenge."
            },
            {
                question: "In our Hunter Lore, which frequency of audio shielding is used by Idol Hunters to deflect shadow leaks?",
                options: ["The Silver Screamer", "Neon Wave Grid", "Bass Drop Barrier", "Vocal Vibrato Shield"],
                answer: 1,
                explanation: "The Neon Wave Grid uses pink and cyan frequencies to vaporize shadow leaks before they disrupt music networks."
            },
            {
                question: "Which fourth-generation K-Pop girl group has virtual avatar duplicates called 'ae' that live in a digital world?",
                options: ["aespa", "IVE", "NMIXX", "BABYMONSTER"],
                answer: 0,
                explanation: "aespa's concept is built around connecting with their virtual AI avatars ('ae') in a sci-fi metaverse called Kwangya."
            },
            {
                question: "What is 'Point Choreography' in K-Pop dance terminology?",
                options: ["Dancing on your toes", "The signature, highly memorable dance move in a song", "A dance score sheet", "Dancing with a pointer stick"],
                answer: 1,
                explanation: "Point choreography is the easy, catchy, and highly repetitive signature dance move that fans can easily follow and cover."
            },
            {
                question: "Which of the following is the official lightstick name for BTS?",
                options: ["The Pink Hammer", "The Nacho", "The Army Bomb", "The Candy Bong"],
                answer: 2,
                explanation: "BTS's spherical, glowing lightstick is called the 'Army Bomb' and can sync via Bluetooth at live concerts."
            },
            {
                question: "Which legendary K-Pop group is known as the 'Nation's Girl Group' with iconic hits like 'Cheer Up' and 'TT'?",
                options: ["TWICE", "Red Velvet", "Girls' Generation", "MAMAMOO"],
                answer: 0,
                explanation: "TWICE, with 9 active members, is famous for their incredibly cute and high-energy bubblegum pop songs."
            },
            {
                question: "How do K-Pop Demon Hunters recharge their Special Energy gauge in battle?",
                options: ["By taking a break", "By making typos", "By maintaining perfect high-speed typing combos", "By shutting off the music"],
                answer: 2,
                explanation: "Perfect typing combos amplify soundwave resonance, charging the hero's specialized battery grid instantly!"
            }
        ];

        this.pool = [];
        this.resetPool();
    }

    resetPool() {
        this.pool = [...this.questions];
    }

    getRandomQuestion() {
        if (this.pool.length === 0) {
            this.resetPool();
        }
        
        const index = Math.floor(Math.random() * this.pool.length);
        const question = this.pool[index];
        
        // Remove from pool to prevent immediate repetition
        this.pool.splice(index, 1);
        
        return question;
    }
}

// Instantiate global quiz database
const quiz = new QuizEngine();
