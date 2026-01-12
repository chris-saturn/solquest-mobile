
// NES Resolution: 256x240, visible 256x224
// We'll use a scale factor to make it bigger on modern screens
const SCALE = 3;
const NES_WIDTH = 256;
const NES_HEIGHT = 240;
const HUD_HEIGHT = 56;
const GAME_HEIGHT = NES_HEIGHT - HUD_HEIGHT;
const TILE = 16;

// Solana-inspired color palette
const NES = {
  black: '#000000',
  white: '#fcfcfc',
  
  // Solana purples
  purple: '#9945FF',
  purpleDark: '#7B2FE0',
  purpleDeep: '#14111f',
  
  // Solana teals/greens
  teal: '#14F195',
  tealDark: '#0BC076',
  cyan: '#00D1FF',
  
  // Space colors
  spaceBg: '#0a0a12',
  nebula: '#1a1030',
  starfield: '#12101f',
  
  // Character colors (bright for visibility)
  tunic: '#14F195',
  tunicDark: '#0BC076',
  skin: '#fcbcb0',
  
  // Accent colors
  pink: '#FB2DEB',
  orange: '#fca044',
  tan: '#f8b800',
  red: '#f83800',
  redBright: '#ff5555',
  
  // Grays
  gray: '#7c7c7c',
  grayLight: '#bcbcbc',
  grayDark: '#383838',
  
  // Terrain variations
  grass: '#14F195',
  grassDark: '#0BC076',
  sand: '#9945FF',
  sandDark: '#7B2FE0',
  water: '#00D1FF',
  waterDark: '#0088aa',
  brownLight: '#9945FF',
  brown: '#7B2FE0',
  brownDark: '#14111f',
  blueDark: '#1a1030',
};

// Screen definitions - Space themed
const SCREENS = {
  overworld: {
    name: 'STATION ALPHA',
    bg: NES.nebula,
    bgDark: NES.purpleDeep,
    walls: [
      { x: 0, y: 0, w: 112, h: 16 },
      { x: 144, y: 0, w: 112, h: 16 },
      { x: 0, y: GAME_HEIGHT - 16, w: 104, h: 16 },
      { x: 152, y: GAME_HEIGHT - 16, w: 104, h: 16 },
      { x: 0, y: 0, w: 16, h: 64 },
      { x: 0, y: 112, w: 16, h: 72 },
      { x: NES_WIDTH - 16, y: 0, w: 16, h: 64 },
      { x: NES_WIDTH - 16, y: 112, w: 16, h: 72 },
      { x: 112, y: 110, w: 32, h: 16 },
    ],
    exits: { up: 'cave', down: 'south', left: 'west', right: 'east' },
    hasCave: true,
    enemies: [
      { x: 40, y: 40, type: 0, sprite: 'octorok' },
      { x: 200, y: 40, type: 1, sprite: 'moblin' },
      { x: 40, y: 130, type: 2, sprite: 'keese' },
      { x: 200, y: 130, type: 0, sprite: 'octorok' },
    ],
  },
  west: {
    name: 'ASTEROID FIELD',
    bg: NES.purpleDark,
    bgDark: NES.purpleDeep,
    walls: [
      { x: 0, y: 0, w: NES_WIDTH, h: 16 },
      { x: 0, y: GAME_HEIGHT - 16, w: NES_WIDTH, h: 16 },
      { x: 0, y: 0, w: 16, h: GAME_HEIGHT },
      { x: NES_WIDTH - 16, y: 0, w: 16, h: 64 },
      { x: NES_WIDTH - 16, y: 112, w: 16, h: 72 },
      { x: 80, y: 64, w: 32, h: 32 },
      { x: 160, y: 96, w: 32, h: 32 },
    ],
    exits: { right: 'overworld' },
    enemies: [
      { x: 40, y: 50, type: 0, sprite: 'moblin' },
      { x: 180, y: 50, type: 0, sprite: 'moblin' },
      { x: 40, y: 120, type: 2, sprite: 'octorok' },
      { x: 120, y: 130, type: 2, sprite: 'octorok' },
      { x: 200, y: 140, type: 0, sprite: 'moblin' },
    ],
  },
  east: {
    name: 'NEBULA SECTOR',
    bg: NES.waterDark,
    bgDark: NES.blueDark,
    walls: [
      { x: 0, y: 0, w: NES_WIDTH, h: 16 },
      { x: 0, y: GAME_HEIGHT - 16, w: NES_WIDTH, h: 16 },
      { x: 0, y: 0, w: 16, h: 64 },
      { x: 0, y: 112, w: 16, h: 72 },
      { x: NES_WIDTH - 16, y: 0, w: 16, h: GAME_HEIGHT },
      { x: 64, y: 48, w: 48, h: 16 },
      { x: 144, y: 48, w: 48, h: 16 },
      { x: 104, y: 112, w: 48, h: 16 },
    ],
    exits: { left: 'overworld' },
    enemies: [
      { x: 60, y: 80, type: 2, sprite: 'keese' },
      { x: 120, y: 60, type: 2, sprite: 'keese' },
      { x: 180, y: 80, type: 2, sprite: 'keese' },
      { x: 80, y: 140, type: 2, sprite: 'keese' },
      { x: 160, y: 140, type: 2, sprite: 'keese' },
    ],
  },
  south: {
    name: 'VOID ZONE',
    bg: NES.spaceBg,
    bgDark: NES.black,
    walls: [
      { x: 0, y: 0, w: 104, h: 16 },
      { x: 152, y: 0, w: 104, h: 16 },
      { x: 0, y: GAME_HEIGHT - 16, w: NES_WIDTH, h: 16 },
      { x: 0, y: 0, w: 16, h: GAME_HEIGHT },
      { x: NES_WIDTH - 16, y: 0, w: 16, h: GAME_HEIGHT },
      { x: 48, y: 48, w: 16, h: 32 },
      { x: 192, y: 48, w: 16, h: 32 },
      { x: 96, y: 120, w: 64, h: 24 },
    ],
    exits: { up: 'overworld' },
    enemies: [
      { x: 70, y: 40, type: 0, sprite: 'octorok' },
      { x: 170, y: 40, type: 1, sprite: 'moblin' },
      { x: 40, y: 100, type: 2, sprite: 'keese' },
      { x: 120, y: 50, type: 0, sprite: 'octorok' },
      { x: 200, y: 100, type: 1, sprite: 'moblin' },
    ],
  },
};

// Pixel art helper - draws a grid of pixels
const PixelSprite = ({ x, y, pixels, palette, scale = 1, isMobile = false }) => {
  const effectiveScale = isMobile ? scale * 1.5 : scale; // 1.5x larger on mobile
  const rects = [];
  pixels.forEach((row, py) => {
    row.split('').forEach((char, px) => {
      if (char !== '.' && palette[char]) {
        rects.push(
          <rect
            key={`${py}-${px}`}
            x={(x + px * effectiveScale) * SCALE}
            y={(y + py * effectiveScale) * SCALE}
            width={effectiveScale * SCALE}
            height={effectiveScale * SCALE}
            fill={palette[char]}
          />
        );
      }
    });
  });
  return <g>{rects}</g>;
};

// Hero portrait for start screen - MERT (bald, full beard, black shirt)
const HERO_PORTRAIT = [
  '.......SSSSSS...........',
  '......SSSSSSSS..........',
  '.....SSSSSSSSSS.........',
  '....SSSSSSSSSSSS........',
  '....SSSSSSSSSSSS........',
  '...SSSSSSSSSSSSSS.......',
  '...SSSSSSSSSSSSSS.......',
  '...SSSSEESSSEESSS.......',
  '...SSSSEESSSEESSS.......',
  '...SSSSSSSSSSSSSS.......',
  '...SSSSSSNNNSSSSS.......',
  '...SSSSSSNNNSSSSS.......',
  '....SSSSSSSSSSSS........',
  '...BBSSSSSSSSSSBB.......',
  '..BBBBBSSSSSSBBBBB......',
  '..BBBBBBBBBBBBBBBB......',
  '.BBBBBBBBBBBBBBBBBB.....',
  '.BBBBBBBBBBBBBBBBBB.....',
  '.BBBBBBBBBBBBBBBBBB.....',
  '..BBBBBBBBBBBBBBBB......',
  '...BBBBBBBBBBBBBB.......',
  '.....BBBBBBBBBB.........',
  '.......SSSSSS...........',
  '......KKKKKKKK..........',
  '.....KKKKKKKKKK.........',
  '....KKKKKKKKKKKK........',
  '...KKKKKKKKKKKKKK.......',
  '..KKKKKKKKKKKKKKKK......',
  '..KKKKKKKKKKKKKKKK......',
  '.KKKKKKKKKKKKKKKKKK.....',
];

const HERO_PALETTE = {
  'S': '#c9a67a', // skin - olive/tan
  'E': '#1a1a1a', // eyes - dark
  'B': '#0f0805', // beard - very dark brown/black
  'K': '#080808', // black shirt
  'N': '#c9a67a', // nose (skin)
};

// Link sprite data (with outlines)
const LINK_SPRITES = {
  down: [
    '...OSSSSO...',
    '..OSSSSSSO..',
    '..OSSESESO..',
    '..OSSSSSSO..',
    '..OSDDDDDSO.',
    '..ODDDDDDDO.',
    '...OTTTTOO..',
    '.OSSTTTTSSO.',
    '.OSTTTTTTS..',
    '.OSTTTTTTS..',
    '..OTTTTTT...',
    '..OTTOOTOO..',
    '...BB..BB...',
    '..OBBOOBBO..',
  ],
  up: [
    '...OSSSSO...',
    '..OSSSSSSO..',
    '..OSSSSSSO..',
    '..OSSSSSSO..',
    '..OSSSSSSO..',
    '...OSSSSO...',
    '...OTTTTOO..',
    '.OSSTTTTSSO.',
    '.OSTTTTTTS..',
    '.OSTTTTTTS..',
    '..OTTTTTT...',
    '..OTTOOTOO..',
    '...BB..BB...',
    '..OBBOOBBO..',
  ],
  left: [
    '...OSSSSO...',
    '..OSSSSSSO..',
    '.OESSSSSSO..',
    '.OSSSSSSO...',
    '.ODDDDSO....',
    '..ODDDO.....',
    '...OTTTTOO..',
    '..OTTTTTSO..',
    '.OTTTTTTSO..',
    '.OTTTTTTSO..',
    '..OTTTTTT...',
    '..OTTOOTOO..',
    '...BB..BB...',
    '..OBBOOBBO..',
  ],
  right: [
    '...OSSSSO...',
    '..OSSSSSSO..',
    '..OSSSSSSEO.',
    '...OSSSSSSO.',
    '....OSDDDDOO',
    '.....ODDDO..',
    '...OTTTTOO..',
    '..OSTTTTTOO.',
    '..OSTTTTTTOO',
    '..OSTTTTTTOO',
    '..OTTTTTT...',
    '..OTTOOTOO..',
    '...BB..BB...',
    '..OBBOOBBO..',
  ],
};

const LINK_ATTACK = {
  down: [
    '...OSSSSO...',
    '..OSSSSSSO..',
    '..OSSESESO..',
    '..OSSSSSSO..',
    '..OSDDDDDSO.',
    '..ODDDDDDDO.',
    '...OTTTTOO..',
    '...OTTTTOO..',
    '.OSTTTTTTS..',
    '.OSTTTTTTS..',
    '..OTTTTTT...',
    '..OTTMMTOO..',
    '...TT..TT...',
    '..OBBOOBBO..',
    '....MMMM....',
    '.....MM.....',
    '.....MM.....',
    '.....MM.....',
    '.....WW.....',
    '.....WW.....',
  ],
  up: [
    '.....WW.....',
    '.....WW.....',
    '.....MM.....',
    '.....MM.....',
    '.....MM.....',
    '....MMMM....',
    '...OSSSSO...',
    '..OSSSSSSO..',
    '..OSSSSSSO..',
    '..OSSSSSSO..',
    '...OTTTTOO..',
    '.OSSTTTTSSO.',
    '.OSTTTTTTS..',
    '..OTTTTTT...',
    '..OTTOOTOO..',
    '..OBBOOBBO..',
  ],
  left: [
    '...OSSSSO...',
    '..OSSSSSSO..',
    '.OESSSSSSO..',
    '.OSSSSSSO...',
    '.ODDDDSO....',
    '..ODDDO.....',
    '...OTTTTOO..',
    '...OTTTTSO..',
    '...OTTTTSO..',
    '...OTTTTTT..',
    '...OTTOOTOO.',
    '....BB..BB..',
    '...OBBOOBBO.',
  ],
  right: [
    '...OSSSSO...',
    '..OSSSSSSO..',
    '..OSSSSSSEO.',
    '...OSSSSSSO.',
    '....OSDDDDOO',
    '.....ODDDO..',
    '..OTTTTOO...',
    '..OSTTTTOO..',
    '..OSTTTTOO..',
    '..TTTTTTOO..',
    '.OTTOOTOO...',
    '..BB..BB....',
    '.OBBOOBBO...',
  ],
};

const LINK_PALETTE = {
  'S': '#c9a67a',       // Skin - olive/tan like Mert
  'E': '#1a1a1a',       // Eyes - dark
  'D': '#0f0805',       // Dark beard
  'T': '#14F195',       // Tunic body (Solana teal)
  'B': '#9945FF',       // Boots (Solana purple)
  'M': NES.grayLight,   // Metal/sword
  'W': NES.white,       // Sword shine
  'O': NES.black,       // Outline
};

const LINK_ITEM_GET = [
  '...OSSSSO...',
  '..OSSSSSSO..',
  '..OSSESESO..',
  '..OSSSSSSO..',
  '..OSDDDDDSO.',
  '..ODDDDDDDO.',
  '.OSS.SS.SSO.',
  '.OS.TTTT.S..',
  '...OTTTTOO..',
  '...OTTTTOO..',
  '..OTTTTTT...',
  '..OTTOOTOO..',
  '...BB..BB...',
  '..OBBOOBBO..',
];

// Octorok-style enemy (16x16)
const OCTOROK = [
  '................',
  '....RRRRRR......',
  '...RRRRRRRR.....',
  '..RRRRRRRRRR....',
  '..RWRRRRRRRR....',
  '..RRRRRRRRRR....',
  '..RRRRRRRRRR....',
  '...RRRRRRRR.....',
  '....RRRRRR......',
  '.....RRRR.......',
  '....RR..RR......',
  '...RR....RR.....',
  '................',
];

const MOBLIN = [
  '......OOOO......',
  '.....OOOOOO.....',
  '....OWOOOWOO....',
  '....OOOOOOOO....',
  '.....OOOOOO.....',
  '......OOOO......',
  '.....OOOOOO.....',
  '....OOOOOOOO....',
  '...OOOOOOOOOO...',
  '....OOOOOOOO....',
  '.....OO..OO.....',
  '....OO....OO....',
];

const KEESE = [
  '..R........R....',
  '.RRR......RRR...',
  'RRRRR....RRRRR..',
  '.RRRRRRRRRRRR...',
  '..RRRRRRRRRR....',
  '...RRRRRRRR.....',
  '....RWWWRR......',
  '.....RRRR.......',
];

const ENEMY_PALETTES = [
  { 'R': '#FF5555', 'O': '#FF8844', 'W': NES.white },     // Red alien
  { 'R': '#9945FF', 'O': '#7B2FE0', 'W': NES.white },     // Purple alien  
  { 'R': '#FB2DEB', 'O': '#cc22bb', 'W': NES.white },     // Pink alien
];

// Audio fanfare
const playFanfare = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [
      { freq: 587, start: 0, dur: 0.1 },
      { freq: 659, start: 0.1, dur: 0.1 },
      { freq: 698, start: 0.2, dur: 0.1 },
      { freq: 784, start: 0.3, dur: 0.1 },
      { freq: 880, start: 0.4, dur: 0.4 },
    ];
    notes.forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = n.freq;
      osc.type = 'square';
      gain.gain.setValueAtTime(0.08, ctx.currentTime + n.start);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + n.start + n.dur);
      osc.start(ctx.currentTime + n.start);
      osc.stop(ctx.currentTime + n.start + n.dur);
    });
  } catch (e) {}
};

// Victory fanfare
const playVictory = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [
      { freq: 523, start: 0, dur: 0.15 },
      { freq: 659, start: 0.15, dur: 0.15 },
      { freq: 784, start: 0.3, dur: 0.15 },
      { freq: 1047, start: 0.45, dur: 0.3 },
      { freq: 784, start: 0.75, dur: 0.15 },
      { freq: 1047, start: 0.9, dur: 0.5 },
    ];
    notes.forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = n.freq;
      osc.type = 'square';
      gain.gain.setValueAtTime(0.1, ctx.currentTime + n.start);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + n.start + n.dur);
      osc.start(ctx.currentTime + n.start);
      osc.stop(ctx.currentTime + n.start + n.dur);
    });
  } catch (e) {}
};

// Cosmic ambient music system
class ChiptuneMusic {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.tempo = 85;
    this.beatIndex = 0;
    this.droneOsc = null;
    this.droneGain = null;
    
    // Ethereal space melody - pentatonic for cosmic feel
    this.melody = [
      392, 0, 523, 0,     // G C
      659, 0, 0, 523,     // E rest rest C
      784, 0, 659, 0,     // G E
      523, 0, 0, 0,       // C rest
      880, 0, 784, 0,     // A G
      659, 523, 0, 0,     // E C rest
      784, 0, 880, 0,     // G A
      1047, 0, 880, 784,  // C A G
      659, 0, 0, 0,       // E rest
      523, 0, 392, 0,     // C G
      523, 659, 784, 0,   // C E G
      880, 0, 0, 0,       // A rest
    ];
    
    // Deep space bass drone notes
    this.bass = [
      65, 65, 65, 65,     // C drone
      65, 65, 87, 87,     // C C F F
      87, 87, 87, 87,     // F drone
      98, 98, 87, 65,     // G G F C
      65, 65, 65, 65,
      87, 87, 98, 98,
      98, 98, 87, 87,
      65, 65, 65, 65,
      73, 73, 73, 73,     // D drone
      82, 82, 82, 82,     // E drone
      87, 87, 87, 87,
      65, 65, 65, 65,
    ];
    
    // Shimmering pad chords
    this.pads = [
      [131, 165, 196, 262],  // Cm
      [131, 165, 196, 262],
      [175, 220, 262, 349],  // F
      [196, 247, 294, 392],  // G
      [131, 165, 196, 262],
      [175, 220, 262, 349],
      [196, 247, 294, 392],
      [165, 208, 247, 330],  // Em
      [147, 185, 220, 294],  // Dm
      [165, 208, 247, 330],
      [175, 220, 262, 349],
      [131, 165, 196, 262],
    ];
    
    // Cosmic arpeggio patterns
    this.arpPatterns = [
      [0, 4, 7, 12, 7, 4],
      [0, 3, 7, 12, 7, 3],
      [0, 5, 7, 12, 7, 5],
    ];
  }
  
  start() {
    if (this.isPlaying) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.isPlaying = true;
      this.beatIndex = 0;
      
      // Start background drone
      this.startDrone();
      
      const beatDuration = 60 / this.tempo;
      
      this.intervalId = setInterval(() => {
        if (!this.isPlaying) return;
        
        const melodyIdx = this.beatIndex % this.melody.length;
        const melodyNote = this.melody[melodyIdx];
        const bassNote = this.bass[this.beatIndex % this.bass.length];
        const padChord = this.pads[Math.floor(this.beatIndex / 4) % this.pads.length];
        
        // Melody - ethereal lead with delay effect simulation
        if (melodyNote > 0) {
          this.playNote(melodyNote, 'sine', 0.06, beatDuration * 1.5);
          // Echo/delay simulation
          setTimeout(() => {
            if (this.isPlaying) this.playNote(melodyNote, 'sine', 0.03, beatDuration * 1.2);
          }, 150);
          setTimeout(() => {
            if (this.isPlaying) this.playNote(melodyNote * 1.5, 'sine', 0.015, beatDuration * 0.8);
          }, 300);
        }
        
        // Deep bass pulse
        if (bassNote > 0 && this.beatIndex % 2 === 0) {
          this.playNote(bassNote, 'triangle', 0.08, beatDuration * 1.8);
          this.playNote(bassNote * 0.5, 'sine', 0.04, beatDuration * 2);
        }
        
        // Shimmering pad on every 4 beats
        if (this.beatIndex % 4 === 0) {
          padChord.forEach((note, i) => {
            setTimeout(() => {
              if (this.isPlaying) {
                this.playPad(note, 0.02, beatDuration * 3);
              }
            }, i * 30);
          });
        }
        
        // Cosmic arpeggio
        if (this.beatIndex % 3 === 0) {
          const baseNote = padChord[0];
          const pattern = this.arpPatterns[this.beatIndex % this.arpPatterns.length];
          pattern.forEach((semitone, i) => {
            setTimeout(() => {
              if (this.isPlaying) {
                const freq = baseNote * Math.pow(2, semitone / 12);
                this.playNote(freq * 2, 'sine', 0.025, beatDuration * 0.4);
              }
            }, i * 80);
          });
        }
        
        // Random twinkle stars
        if (Math.random() < 0.15) {
          const twinkleFreq = 1000 + Math.random() * 2000;
          this.playNote(twinkleFreq, 'sine', 0.015, 0.1);
        }
        
        this.beatIndex++;
      }, beatDuration * 1000);
      
    } catch (e) {
      console.log('Audio not supported');
    }
  }
  
  startDrone() {
    if (!this.ctx) return;
    
    // Low drone
    this.droneOsc = this.ctx.createOscillator();
    this.droneGain = this.ctx.createGain();
    
    this.droneOsc.connect(this.droneGain);
    this.droneGain.connect(this.ctx.destination);
    
    this.droneOsc.frequency.value = 55; // Low A
    this.droneOsc.type = 'sine';
    this.droneGain.gain.value = 0.04;
    
    this.droneOsc.start();
    
    // Second drone for richness
    const drone2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    drone2.connect(gain2);
    gain2.connect(this.ctx.destination);
    drone2.frequency.value = 82.5; // E
    drone2.type = 'sine';
    gain2.gain.value = 0.025;
    drone2.start();
    this.drone2 = drone2;
    this.droneGain2 = gain2;
  }
  
  playNote(freq, type, volume, duration) {
    if (!this.ctx || !this.isPlaying) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.frequency.value = freq;
    osc.type = type;
    
    const now = this.ctx.currentTime;
    // Soft attack
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    
    osc.start(now);
    osc.stop(now + duration);
  }
  
  playPad(freq, volume, duration) {
    if (!this.ctx || !this.isPlaying) return;
    
    // Layer multiple oscillators for rich pad sound
    ['sine', 'triangle'].forEach((type, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.frequency.value = freq * (1 + i * 0.002); // Slight detune
      osc.type = type;
      
      const now = this.ctx.currentTime;
      const vol = volume / (i + 1);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.3);
      gain.gain.linearRampToValueAtTime(vol * 0.7, now + duration * 0.6);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      
      osc.start(now);
      osc.stop(now + duration);
    });
  }
  
  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.droneOsc) {
      this.droneOsc.stop();
      this.droneOsc = null;
    }
    if (this.drone2) {
      this.drone2.stop();
      this.drone2 = null;
    }
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }
  
  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }
}

const bgMusic = new ChiptuneMusic();

function ZeldaGame() {
  const [startScreen, setStartScreen] = React.useState(true);
  const [player, setPlayer] = React.useState({ x: 120, y: 80, dir: 'down', attacking: false, frame: 0 });
  const [monsters, setMonsters] = React.useState([]);
  const [score, setScore] = React.useState(0);
  const [gameOver, setGameOver] = React.useState(false);
  const [health, setHealth] = React.useState(3);
  const [invincible, setInvincible] = React.useState(false);
  const [hasSword, setHasSword] = React.useState(false);
  const [screen, setScreen] = React.useState('overworld');
  const [swordPickup, setSwordPickup] = React.useState(false);
  const [swordFrame, setSwordFrame] = React.useState(0);
  const [swordTaken, setSwordTaken] = React.useState(false);
  const [walkFrame, setWalkFrame] = React.useState(0);
  const [projectiles, setProjectiles] = React.useState([]);
  const [musicPlaying, setMusicPlaying] = React.useState(false);
  const [stones, setStones] = React.useState({ west: false, east: false, south: false });
  const [stoneSpawned, setStoneSpawned] = React.useState({ west: false, east: false, south: false });
  const [stonePickup, setStonePickup] = React.useState(null); // 'west', 'east', 'south' or null
  const [stoneFrame, setStoneFrame] = React.useState(0);
  const [gameComplete, setGameComplete] = React.useState(false);
  const [showEnding, setShowEnding] = React.useState(false);
  const [boss, setBoss] = React.useState(null); // { x, y, health, phase }
  const [bossHits, setBossHits] = React.useState(0);
  const [bossProjectiles, setBossProjectiles] = React.useState([]);
  const [finalStone, setFinalStone] = React.useState(false);
  const [finalStonePickup, setFinalStonePickup] = React.useState(false);
  const [heartDropped, setHeartDropped] = React.useState(0); // Count of hearts dropped, max 2
  const [heartOnGround, setHeartOnGround] = React.useState(null); // { x, y }
  const [bossPortalScreen, setBossPortalScreen] = React.useState(null); // which screen has the portal to boss
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 1024);
  const [joystickActive, setJoystickActive] = React.useState(false);
  const [joystickPos, setJoystickPos] = React.useState({ x: 0, y: 0 });
  const keys = React.useRef({});
  const bossRef = React.useRef(null);
  const playerRef = React.useRef({ x: 120, y: 80, dir: 'down', attacking: false, frame: 0 });
  const invincibleRef = React.useRef(false);
  const joystickRef = React.useRef(null);

  const STONE_DATA = {
    west: { name: 'IBRL STONE', color: '#FF6B6B', desc: 'Speed of Light' },
    east: { name: 'DEFI STONE', color: '#14F195', desc: 'Financial Freedom' },
    south: { name: 'PRIVACY STONE', color: '#9945FF', desc: 'Digital Sovereignty' },
  };
  const lastMove = React.useRef(0);

  const GAME_Y = HUD_HEIGHT;

  // Mobile detection and resize handler
  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Virtual joystick handlers for mobile
  const handleJoystickStart = (e) => {
    if (!isMobile) return;
    e.preventDefault();
    setJoystickActive(true);
    const touch = e.touches[0];
    const rect = joystickRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    updateJoystickPosition(touch.clientX - centerX, touch.clientY - centerY);
  };

  const handleJoystickMove = (e) => {
    if (!isMobile || !joystickActive) return;
    e.preventDefault();
    const touch = e.touches[0];
    const rect = joystickRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    updateJoystickPosition(touch.clientX - centerX, touch.clientY - centerY);
  };

  const handleJoystickEnd = (e) => {
    if (!isMobile) return;
    e.preventDefault();
    setJoystickActive(false);
    setJoystickPos({ x: 0, y: 0 });
    keys.current['arrowup'] = false;
    keys.current['arrowdown'] = false;
    keys.current['arrowleft'] = false;
    keys.current['arrowright'] = false;
  };

  const updateJoystickPosition = (deltaX, deltaY) => {
    const maxDistance = 40;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    if (distance > maxDistance) {
      deltaX = (deltaX / distance) * maxDistance;
      deltaY = (deltaY / distance) * maxDistance;
    }
    
    setJoystickPos({ x: deltaX, y: deltaY });
    
    // Update virtual keys based on joystick position
    const threshold = 15;
    keys.current['arrowup'] = deltaY < -threshold;
    keys.current['arrowdown'] = deltaY > threshold;
    keys.current['arrowleft'] = deltaX < -threshold;
    keys.current['arrowright'] = deltaX > threshold;
  };

  const handleMobileAttack = () => {
    attack();
  };

  const handleMobileRestart = () => {
    bgMusic.stop();
    setMusicPlaying(false);
    setStartScreen(true);
    setGameOver(false);
    setHealth(3);
    setScore(0);
    setHasSword(false);
    setSwordTaken(false);
    setSwordPickup(false);
    setSwordFrame(0);
    setScreen('overworld');
    setStones({ west: false, east: false, south: false });
    setStoneSpawned({ west: false, east: false, south: false });
    setStonePickup(null);
    setStoneFrame(0);
    setGameComplete(false);
    setShowEnding(false);
    setBoss(null);
    bossRef.current = null;
    setBossHits(0);
    setBossProjectiles([]);
    setFinalStone(false);
    setFinalStonePickup(false);
    setHeartDropped(0);
    setHeartOnGround(null);
    setInvincible(false);
    setBossPortalScreen(null);
    setPlayer({ x: 120, y: 80, dir: 'down', attacking: false, frame: 0 });
    setProjectiles([]);
    setMonsters([]);
  };

  const caveWalls = [
    { x: 0, y: 0, w: 104, h: 16 },
    { x: 152, y: 0, w: 104, h: 16 },
    { x: 0, y: 0, w: 16, h: GAME_HEIGHT },
    { x: NES_WIDTH - 16, y: 0, w: 16, h: GAME_HEIGHT },
    { x: 0, y: GAME_HEIGHT - 16, w: 104, h: 16 },
    { x: 152, y: GAME_HEIGHT - 16, w: 104, h: 16 },
  ];

  const currentScreenData = SCREENS[screen] || SCREENS.overworld;
  const walls = screen === 'cave' ? caveWalls : currentScreenData.walls;

  const spawnMonsters = React.useCallback((screenName = 'overworld') => {
    const screenData = SCREENS[screenName];
    if (!screenData || !screenData.enemies) {
      setMonsters([]);
      return;
    }
    setMonsters(screenData.enemies.map((e, i) => ({ 
      ...e, 
      id: Date.now() + i, 
      alive: true 
    })));
  }, []);

  // Cleanup music on unmount
  React.useEffect(() => {
    return () => {
      bgMusic.stop();
    };
  }, []);

  React.useEffect(() => {
    if (swordPickup && swordFrame < 50) {
      const t = setTimeout(() => setSwordFrame(f => f + 1), 35);
      return () => clearTimeout(t);
    } else if (swordPickup && swordFrame >= 50) {
      setSwordPickup(false);
      setHasSword(true);
    }
  }, [swordPickup, swordFrame]);

  // Stone pickup animation
  React.useEffect(() => {
    if (stonePickup && stoneFrame < 60) {
      const t = setTimeout(() => setStoneFrame(f => f + 1), 35);
      return () => clearTimeout(t);
    } else if (stonePickup && stoneFrame >= 60) {
      const newStones = { ...stones, [stonePickup]: true };
      setStones(newStones);
      
      // Check if this was the 3rd stone - spawn portal here
      const stoneCount = Object.values(newStones).filter(Boolean).length;
      if (stoneCount === 3) {
        setBossPortalScreen(stonePickup); // Portal spawns on this screen
      }
      
      setStonePickup(null);
      setStoneFrame(0);
    }
  }, [stonePickup, stoneFrame, stones]);

  // Walk animation
  React.useEffect(() => {
    const t = setInterval(() => setWalkFrame(f => (f + 1) % 2), 150);
    return () => clearInterval(t);
  }, []);

  const collides = (x, y, w, h, wallList) => {
    for (const wall of wallList) {
      if (x < wall.x + wall.w && x + w > wall.x && y < wall.y + wall.h && y + h > wall.y) return true;
    }
    return false;
  };

  const swordHitbox = (px, py, dir) => {
    const len = 18, w = 14;
    switch (dir) {
      case 'up': return { x: px, y: py - len, w: w, h: len };
      case 'down': return { x: px, y: py + 14, w: w, h: len };
      case 'left': return { x: px - len, y: py, w: len, h: w };
      case 'right': return { x: px + 14, y: py, w: len, h: w };
      default: return { x: 0, y: 0, w: 0, h: 0 };
    }
  };

  const attack = React.useCallback(() => {
    if (player.attacking || gameOver || !hasSword || swordPickup || stonePickup) return;
    setPlayer(p => ({ ...p, attacking: true }));
    
    // Fire sword beam if at full health
    if (health === 3) {
      const beamSpeed = 6;
      let dx = 0, dy = 0;
      switch (player.dir) {
        case 'up': dy = -beamSpeed; break;
        case 'down': dy = beamSpeed; break;
        case 'left': dx = -beamSpeed; break;
        case 'right': dx = beamSpeed; break;
      }
      setProjectiles(prev => [...prev, {
        x: player.x + 4,
        y: player.y + 4,
        dx,
        dy,
        id: Date.now(),
        dir: player.dir,
      }]);
    }
    
    const hit = swordHitbox(player.x, player.y, player.dir);
    setMonsters(prev => {
      let killed = 0;
      let killedPos = null;
      const next = prev.map(m => {
        if (m.alive && hit.x < m.x + 14 && hit.x + hit.w > m.x && hit.y < m.y + 14 && hit.y + hit.h > m.y) {
          killed++;
          killedPos = { x: m.x, y: m.y };
          return { ...m, alive: false };
        }
        return m;
      });
      if (killed) {
        setScore(s => s + killed * 100);
        // Random heart drop (15% chance, max 2 per game)
        if (heartDropped < 2 && killedPos && Math.random() < 0.15) {
          setHeartOnGround({ x: killedPos.x, y: killedPos.y });
          setHeartDropped(prev => prev + 1);
        }
      }
      return next;
    });
    setTimeout(() => setPlayer(p => ({ ...p, attacking: false })), 120);
  }, [player, gameOver, hasSword, swordPickup, stonePickup, health, heartDropped]);

  React.useEffect(() => {
    const down = e => {
      // Spacebar starts game from start screen
      if (startScreen && e.key === ' ') {
        e.preventDefault();
        setStartScreen(false);
        spawnMonsters('overworld');
        return;
      }
      
      // R key always restarts to start screen
      if (e.key === 'r' || e.key === 'R') {
        bgMusic.stop();
        setMusicPlaying(false);
        setStartScreen(true);
        setGameOver(false);
        setHealth(3);
        setScore(0);
        setHasSword(false);
        setSwordTaken(false);
        setSwordPickup(false);
        setSwordFrame(0);
        setScreen('overworld');
        setStones({ west: false, east: false, south: false });
        setStoneSpawned({ west: false, east: false, south: false });
        setStonePickup(null);
        setStoneFrame(0);
        setGameComplete(false);
        setShowEnding(false);
        setBoss(null);
        bossRef.current = null;
        setBossHits(0);
        setBossProjectiles([]);
        setFinalStone(false);
        setFinalStonePickup(false);
        setHeartDropped(0);
        setHeartOnGround(null);
        setInvincible(false);
        setBossPortalScreen(null);
        setPlayer({ x: 120, y: 80, dir: 'down', attacking: false, frame: 0 });
        setProjectiles([]);
        setMonsters([]);
        return;
      }
      
      if (swordPickup || stonePickup || finalStonePickup) return;
      keys.current[e.key.toLowerCase()] = true;
      if (e.key === ' ' || e.key === 'z' || e.key === 'Z') { e.preventDefault(); attack(); }
      if (e.key === 'm' || e.key === 'M') { 
        const playing = bgMusic.toggle(); 
        setMusicPlaying(playing);
      }
      // DEBUG: Tab to warp to boss
      if (e.key === 'Tab') {
        e.preventDefault();
        setStartScreen(false);
        setHasSword(true);
        setSwordTaken(true);
        setStones({ west: true, east: true, south: true });
        setBossPortalScreen('south');
        setScreen('cave');
        setPlayer(p => ({ ...p, x: 120, y: 140, dir: 'up' }));
        setMonsters([]);
        setProjectiles([]);
        setBossProjectiles([]);
        setBoss({ x: 100, y: 50, dir: 1, invuln: false });
        bossRef.current = { x: 100, y: 50, dir: 1, invuln: false };
        setBossHits(0);
      }
    };
    const up = e => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, [attack, gameOver, showEnding, spawnMonsters, swordPickup, stonePickup, finalStonePickup, startScreen]);

  // Screen transitions
  React.useEffect(() => {
    if (swordPickup) return;
    const px = player.x + 8, py = player.y + 8;
    const screenData = SCREENS[screen];
    
    // Boss portal transition - FIRST, before other transitions
    // Portal appears at the exit of the screen where 3rd stone was collected
    if (bossPortalScreen && screen === bossPortalScreen && !boss && !finalStone && !gameComplete) {
      let enterPortal = false;
      
      // Check portal entry based on which screen (each has different exit location)
      if (bossPortalScreen === 'south' && py < 24 && px > 104 && px < 152) {
        enterPortal = true; // Top exit
      } else if (bossPortalScreen === 'west' && px > NES_WIDTH - 24 && py > 64 && py < 112) {
        enterPortal = true; // Right exit
      } else if (bossPortalScreen === 'east' && px < 24 && py > 64 && py < 112) {
        enterPortal = true; // Left exit
      }
      
      if (enterPortal) {
        setScreen('cave');
        setPlayer(p => ({ ...p, x: 120, y: GAME_HEIGHT - 40, dir: 'up' }));
        setMonsters([]);
        setProjectiles([]);
        return;
      }
    }
    
    // Cave transitions (special case) - only works before getting all stones
    // After collecting 3rd stone, use the boss portal instead
    if (screen === 'overworld' && screenData?.hasCave && px > 112 && px < 144 && py < 20 && !bossPortalScreen) {
      setScreen('cave');
      setPlayer(p => ({ ...p, x: 120, y: GAME_HEIGHT - 40, dir: 'up' }));
      setMonsters([]);
      setProjectiles([]);
      return;
    }
    if (screen === 'cave' && px > 104 && px < 152 && py > GAME_HEIGHT - 28) {
      // Exit cave - go back to portal screen if boss portal exists, otherwise overworld
      const exitScreen = bossPortalScreen || 'overworld';
      setScreen(exitScreen);
      
      // Position player at the correct entrance based on exit screen
      if (exitScreen === 'south') {
        setPlayer(p => ({ ...p, x: 120, y: 24, dir: 'down' })); // Came from top
      } else if (exitScreen === 'west') {
        setPlayer(p => ({ ...p, x: NES_WIDTH - 32, y: 88, dir: 'left' })); // Came from right
      } else if (exitScreen === 'east') {
        setPlayer(p => ({ ...p, x: 24, y: 88, dir: 'right' })); // Came from left
      } else {
        setPlayer(p => ({ ...p, y: 24, dir: 'down' })); // Default overworld
        spawnMonsters('overworld');
      }
      setProjectiles([]);
      return;
    }
    
    // Regular screen transitions
    if (screen !== 'cave' && screenData?.exits) {
      // Up
      if (screenData.exits.up && py < 20 && px > 104 && px < 152) {
        const newScreen = screenData.exits.up;
        if (newScreen !== 'cave') {
          setScreen(newScreen);
          setPlayer(p => ({ ...p, y: GAME_HEIGHT - 32, dir: 'up' }));
          spawnMonsters(newScreen);
          setProjectiles([]);
        }
      }
      // Down
      if (screenData.exits.down && py > GAME_HEIGHT - 20 && px > 104 && px < 152) {
        setScreen(screenData.exits.down);
        setPlayer(p => ({ ...p, y: 24, dir: 'down' }));
        spawnMonsters(screenData.exits.down);
        setProjectiles([]);
      }
      // Left
      if (screenData.exits.left && px < 20 && py > 64 && py < 112) {
        setScreen(screenData.exits.left);
        setPlayer(p => ({ ...p, x: NES_WIDTH - 32, dir: 'left' }));
        spawnMonsters(screenData.exits.left);
        setProjectiles([]);
      }
      // Right
      if (screenData.exits.right && px > NES_WIDTH - 20 && py > 64 && py < 112) {
        setScreen(screenData.exits.right);
        setPlayer(p => ({ ...p, x: 24, dir: 'right' }));
        spawnMonsters(screenData.exits.right);
        setProjectiles([]);
      }
    }
    
    // Sword pickup in cave
    if (screen === 'cave' && !swordTaken && !hasSword) {
      if (player.x + 14 > 116 && player.x < 140 && player.y + 14 > 88 && player.y < 112) {
        setSwordTaken(true);
        setSwordPickup(true);
        setSwordFrame(0);
        setPlayer(p => ({ ...p, dir: 'down' }));
        playFanfare();
      }
    }
  }, [player.x, player.y, screen, swordTaken, hasSword, swordPickup, spawnMonsters, bossPortalScreen, boss, finalStone, gameComplete]);

  // Game loop
  React.useEffect(() => {
    if (startScreen || gameOver || swordPickup || stonePickup || showEnding || finalStonePickup) return;
    const loop = setInterval(() => {
      let dx = 0, dy = 0, dir = null;
      const spd = 2;
      if (keys.current['arrowup'] || keys.current['w']) { dy = -spd; dir = 'up'; }
      if (keys.current['arrowdown'] || keys.current['s']) { dy = spd; dir = 'down'; }
      if (keys.current['arrowleft'] || keys.current['a']) { dx = -spd; dir = 'left'; }
      if (keys.current['arrowright'] || keys.current['d']) { dx = spd; dir = 'right'; }
      
      if (dx || dy) {
        setPlayer(p => {
          if (p.attacking) return p;
          let nx = Math.max(0, Math.min(NES_WIDTH - 16, p.x + dx));
          let ny = Math.max(0, Math.min(GAME_HEIGHT - 16, p.y + dy));
          if (collides(nx, p.y, 14, 14, walls)) nx = p.x;
          if (collides(p.x, ny, 14, 14, walls)) ny = p.y;
          return { ...p, x: nx, y: ny, dir: dir || p.dir };
        });
      }
      
      if (screen !== 'cave') {
        const now = Date.now();
        if (now - lastMove.current > 350) {
          lastMove.current = now;
          const screenWalls = SCREENS[screen]?.walls || [];
          setMonsters(prev => prev.map(m => {
            if (!m.alive) return m;
            const dirs = [{ dx: 8, dy: 0 }, { dx: -8, dy: 0 }, { dx: 0, dy: 8 }, { dx: 0, dy: -8 }];
            const d = dirs[Math.floor(Math.random() * dirs.length)];
            let nx = Math.max(16, Math.min(NES_WIDTH - 32, m.x + d.dx));
            let ny = Math.max(16, Math.min(GAME_HEIGHT - 32, m.y + d.dy));
            if (collides(nx, ny, 14, 14, screenWalls)) return m;
            return { ...m, x: nx, y: ny };
          }));
        }
      }
    }, 1000 / 60);
    return () => clearInterval(loop);
  }, [startScreen, gameOver, swordPickup, stonePickup, showEnding, finalStonePickup, screen, walls]);

  // Projectile movement and collision
  React.useEffect(() => {
    if (projectiles.length === 0) return;
    
    const loop = setInterval(() => {
      setProjectiles(prev => {
        const updated = prev.map(p => ({
          ...p,
          x: p.x + p.dx,
          y: p.y + p.dy,
        })).filter(p => 
          p.x > 0 && p.x < NES_WIDTH && p.y > 0 && p.y < GAME_HEIGHT
        );
        
        // Check projectile-enemy collisions
        updated.forEach(proj => {
          setMonsters(prevMonsters => {
            let killed = 0;
            let killedPos = null;
            const next = prevMonsters.map(m => {
              if (m.alive && 
                  proj.x < m.x + 14 && proj.x + 8 > m.x &&
                  proj.y < m.y + 14 && proj.y + 8 > m.y) {
                killed++;
                killedPos = { x: m.x, y: m.y };
                return { ...m, alive: false };
              }
              return m;
            });
            if (killed) {
              setScore(s => s + killed * 100);
              // Random heart drop from projectile kill too (15% chance, max 2 per game)
              if (killedPos && Math.random() < 0.15 && heartDropped < 2) {
                setHeartOnGround(prev => {
                  if (prev) return prev; // Already one on ground
                  setHeartDropped(c => c + 1);
                  return { x: killedPos.x, y: killedPos.y };
                });
              }
            }
            return next;
          });
        });
        
        return updated;
      });
    }, 1000 / 60);
    
    return () => clearInterval(loop);
  }, [screen, projectiles.length, heartDropped]);

  // Damage
  React.useEffect(() => {
    if (screen === 'cave' || gameOver || invincible || swordPickup || stonePickup) return;
    const check = setInterval(() => {
      monsters.forEach(m => {
        if (m.alive) {
          const px = player.x, py = player.y;
          if (px < m.x + 12 && px + 14 > m.x + 2 && py < m.y + 12 && py + 14 > m.y + 2) {
            setHealth(h => { 
              if (h - 1 <= 0) {
                setGameOver(true);
                bgMusic.stop();
                setMusicPlaying(false);
              }
              return h - 1; 
            });
            setInvincible(true);
            setTimeout(() => setInvincible(false), 1000);
          }
        }
      });
    }, 80);
    return () => clearInterval(check);
  }, [monsters, player.x, player.y, screen, gameOver, invincible, swordPickup, stonePickup]);

  // Heart pickup - check on every render
  React.useEffect(() => {
    if (!heartOnGround || screen === 'cave') return;
    
    const hx = heartOnGround.x, hy = heartOnGround.y;
    const touching = player.x + 14 > hx && player.x < hx + 14 &&
                     player.y + 14 > hy && player.y < hy + 14;
    
    if (touching) {
      setHealth(h => Math.min(h + 1, 3));
      setHeartOnGround(null);
      playFanfare();
    }
  });

  // Clear heart when changing screens
  React.useEffect(() => {
    setHeartOnGround(null);
  }, [screen]);

  // Respawn
  React.useEffect(() => {
    if (screen !== 'cave' && monsters.length && monsters.every(m => !m.alive)) {
      // Check if this screen should spawn a stone
      if (['west', 'east', 'south'].includes(screen) && !stones[screen] && !stoneSpawned[screen]) {
        // Spawn the stone!
        setStoneSpawned(prev => ({ ...prev, [screen]: true }));
      } else if (!['west', 'east', 'south'].includes(screen) || stones[screen]) {
        // Regular respawn for overworld or if stone already collected
        const t = setTimeout(() => spawnMonsters(screen), 2000);
        return () => clearTimeout(t);
      }
    }
  }, [monsters, screen, spawnMonsters, stones, stoneSpawned]);

  // Stone collection
  React.useEffect(() => {
    if (stonePickup || !stoneSpawned[screen] || stones[screen]) return;
    
    const stoneX = 120, stoneY = 90;
    if (player.x + 14 > stoneX && player.x < stoneX + 16 && 
        player.y + 14 > stoneY && player.y < stoneY + 16) {
      setStonePickup(screen);
      setStoneFrame(0);
      playFanfare();
    }
  }, [player.x, player.y, screen, stoneSpawned, stones, stonePickup]);

  // Check for boss spawn - enter cave with all stones
  React.useEffect(() => {
    if (screen !== 'cave' || !stones.west || !stones.east || !stones.south) return;
    if (boss || bossHits >= 3 || finalStone || finalStonePickup || gameComplete) return;
    
    // Spawn the boss with movement direction
    const newBoss = { x: 100, y: 50, dir: 1, invuln: false };
    setBoss(newBoss);
    bossRef.current = newBoss; // Set ref immediately
    setBossHits(0);
    setBossProjectiles([]);
  }, [screen, stones, boss, bossHits, finalStone, finalStonePickup, gameComplete]);

  // Keep refs updated
  React.useEffect(() => { bossRef.current = boss; }, [boss]);
  React.useEffect(() => { playerRef.current = player; }, [player]);
  React.useEffect(() => { invincibleRef.current = invincible; }, [invincible]);

  // Boss AI - movement left/right
  React.useEffect(() => {
    if (!boss || bossHits >= 3 || screen !== 'cave') return;
    
    const moveInterval = setInterval(() => {
      setBoss(prev => {
        if (!prev) return null;
        let newX = prev.x + prev.dir * 1.6; // Faster per tick since fewer ticks
        let newDir = prev.dir;
        
        // Bounce off walls
        if (newX < 40) {
          newX = 40;
          newDir = 1;
        } else if (newX > 160) {
          newX = 160;
          newDir = -1;
        }
        
        const updated = { ...prev, x: newX, dir: newDir };
        bossRef.current = updated;
        return updated;
      });
    }, 1000 / 30); // 30fps instead of 60
    
    return () => clearInterval(moveInterval);
  }, [!!boss, bossHits, screen]);

  // Boss AI - shoot ETH logos
  React.useEffect(() => {
    if (!boss || bossHits >= 3 || screen !== 'cave') return;
    
    const shoot = () => {
      const currentBoss = bossRef.current;
      const currentPlayer = playerRef.current;
      if (!currentBoss) return;
      
      const bossCenter = { x: currentBoss.x + 20, y: currentBoss.y + 25 };
      const dx = currentPlayer.x + 7 - bossCenter.x;
      const dy = currentPlayer.y + 7 - bossCenter.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const speed = 2;
      
      setBossProjectiles(prev => [...prev, {
        x: bossCenter.x,
        y: bossCenter.y,
        dx: (dx / dist) * speed,
        dy: (dy / dist) * speed,
        id: Date.now(),
      }]);
    };
    
    // Delay first shot by 1.5s, then every 1.5s after
    let shootInterval;
    const startShooting = setTimeout(() => {
      shoot();
      shootInterval = setInterval(shoot, 1500);
    }, 1500);
    
    return () => {
      clearTimeout(startShooting);
      if (shootInterval) clearInterval(shootInterval);
    };
  }, [!!boss, bossHits, screen]); // Only re-run when boss exists/doesn't, not on position changes

  // Boss projectile movement and damage
  React.useEffect(() => {
    if (bossProjectiles.length === 0 || screen !== 'cave') return;
    
    const loop = setInterval(() => {
      setBossProjectiles(prev => {
        // Move projectiles
        let updated = prev.map(p => ({
          ...p,
          x: p.x + p.dx * 2,
          y: p.y + p.dy * 2,
        })).filter(p => 
          p.x > -20 && p.x < NES_WIDTH + 20 && p.y > -20 && p.y < GAME_HEIGHT + 20
        );
        
        // Check damage (using refs to avoid stale closures)
        const px = playerRef.current.x;
        const py = playerRef.current.y;
        
        updated.forEach(proj => {
          if (!invincibleRef.current && proj.x < px + 12 && proj.x + 12 > px &&
              proj.y < py + 12 && proj.y + 12 > py) {
            setHealth(h => { 
              if (h - 1 <= 0) {
                setGameOver(true);
                bgMusic.stop();
                setMusicPlaying(false);
              }
              return h - 1; 
            });
            setInvincible(true);
            setTimeout(() => setInvincible(false), 1000);
            updated = updated.filter(p => p.id !== proj.id);
          }
        });
        
        return updated;
      });
    }, 1000 / 30);
    
    return () => clearInterval(loop);
  }, [bossProjectiles.length, screen]);

  // Player attack hits boss
  React.useEffect(() => {
    if (!boss || !player.attacking || bossHits >= 3 || boss.invuln) return;
    
    const hit = swordHitbox(player.x, player.y, player.dir);
    const bossBox = { x: boss.x, y: boss.y, w: 40, h: 40 };
    
    if (hit.x < bossBox.x + bossBox.w && hit.x + hit.w > bossBox.x &&
        hit.y < bossBox.y + bossBox.h && hit.y + hit.h > bossBox.y) {
      
      // Set boss invulnerable immediately
      setBoss(prev => prev ? { ...prev, invuln: true, hit: true } : null);
      
      setBossHits(prev => {
        const newHits = prev + 1;
        if (newHits >= 3) {
          // Boss defeated!
          playVictory();
          setTimeout(() => {
            setBoss(null);
            setBossProjectiles([]);
            setFinalStone(true);
          }, 500);
        } else {
          playFanfare();
        }
        return newHits;
      });
      
      // Remove invulnerability after delay
      setTimeout(() => {
        setBoss(prev => prev ? { ...prev, invuln: false, hit: false } : null);
      }, 1000);
    }
  }, [player.attacking, player.x, player.y, player.dir, boss, bossHits]);

  // Projectile (sword beam) hits boss
  React.useEffect(() => {
    if (!boss || bossHits >= 3 || boss.invuln || projectiles.length === 0) return;
    
    const bossBox = { x: boss.x, y: boss.y, w: 40, h: 40 };
    
    projectiles.forEach(proj => {
      if (proj.x < bossBox.x + bossBox.w && proj.x + 8 > bossBox.x &&
          proj.y < bossBox.y + bossBox.h && proj.y + 8 > bossBox.y) {
        
        // Remove the projectile
        setProjectiles(prev => prev.filter(p => p.id !== proj.id));
        
        // Set boss invulnerable immediately
        setBoss(prev => prev ? { ...prev, invuln: true, hit: true } : null);
        
        setBossHits(prev => {
          const newHits = prev + 1;
          if (newHits >= 3) {
            playVictory();
            setTimeout(() => {
              setBoss(null);
              setBossProjectiles([]);
              setFinalStone(true);
            }, 500);
          } else {
            playFanfare();
          }
          return newHits;
        });
        
        setTimeout(() => {
          setBoss(prev => prev ? { ...prev, invuln: false, hit: false } : null);
        }, 1000);
      }
    });
  }, [projectiles, boss, bossHits]);

  // Final stone collection
  React.useEffect(() => {
    if (!finalStone || finalStonePickup || gameComplete) return;
    
    const stoneX = 120, stoneY = 90;
    if (player.x + 14 > stoneX && player.x < stoneX + 16 && 
        player.y + 14 > stoneY && player.y < stoneY + 16) {
      setFinalStonePickup(true);
      setStoneFrame(0);
      playVictory();
    }
  }, [player.x, player.y, finalStone, finalStonePickup, gameComplete]);

  // Final stone pickup animation
  React.useEffect(() => {
    if (finalStonePickup && stoneFrame < 60) {
      const t = setTimeout(() => setStoneFrame(f => f + 1), 35);
      return () => clearTimeout(t);
    } else if (finalStonePickup && stoneFrame >= 60) {
      setGameComplete(true);
      setTimeout(() => {
        setShowEnding(true);
        bgMusic.stop();
        setMusicPlaying(false);
      }, 1000);
    }
  }, [finalStonePickup, stoneFrame]);

  const renderHUD = () => (
    <g>
      <rect x={0} y={0} width={NES_WIDTH * SCALE} height={HUD_HEIGHT * SCALE} fill={NES.purpleDeep} />
      
      {/* Solana gradient line */}
      <defs>
        <linearGradient id="solGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9945FF" />
          <stop offset="50%" stopColor="#14F195" />
          <stop offset="100%" stopColor="#00D1FF" />
        </linearGradient>
      </defs>
      <rect x={0} y={HUD_HEIGHT * SCALE - 2 * SCALE} width={NES_WIDTH * SCALE} height={2 * SCALE} fill="url(#solGradient)" />
      
      {/* Life label */}
      <text x={16 * SCALE} y={20 * SCALE} fill={NES.teal} fontSize={10 * SCALE} fontFamily="monospace">
        -LIFE-
      </text>
      
      {/* Hearts */}
      {[0, 1, 2].map(i => (
        <g key={i}>
          {i < health ? (
            // Full heart - teal
            <>
              <rect x={(16 + i * 12) * SCALE} y={28 * SCALE} width={4 * SCALE} height={4 * SCALE} fill={NES.teal} />
              <rect x={(20 + i * 12) * SCALE} y={28 * SCALE} width={4 * SCALE} height={4 * SCALE} fill={NES.teal} />
              <rect x={(14 + i * 12) * SCALE} y={32 * SCALE} width={12 * SCALE} height={4 * SCALE} fill={NES.teal} />
              <rect x={(16 + i * 12) * SCALE} y={36 * SCALE} width={8 * SCALE} height={4 * SCALE} fill={NES.teal} />
              <rect x={(18 + i * 12) * SCALE} y={40 * SCALE} width={4 * SCALE} height={4 * SCALE} fill={NES.teal} />
            </>
          ) : (
            // Empty heart
            <>
              <rect x={(16 + i * 12) * SCALE} y={28 * SCALE} width={4 * SCALE} height={4 * SCALE} fill={NES.grayDark} />
              <rect x={(20 + i * 12) * SCALE} y={28 * SCALE} width={4 * SCALE} height={4 * SCALE} fill={NES.grayDark} />
              <rect x={(14 + i * 12) * SCALE} y={32 * SCALE} width={12 * SCALE} height={4 * SCALE} fill={NES.grayDark} />
              <rect x={(16 + i * 12) * SCALE} y={36 * SCALE} width={8 * SCALE} height={4 * SCALE} fill={NES.grayDark} />
              <rect x={(18 + i * 12) * SCALE} y={40 * SCALE} width={4 * SCALE} height={4 * SCALE} fill={NES.grayDark} />
            </>
          )}
        </g>
      ))}
      
      {/* Items box */}
      <rect x={60 * SCALE} y={16 * SCALE} width={32 * SCALE} height={32 * SCALE} fill={NES.purpleDark} stroke={NES.purple} strokeWidth={SCALE} />
      <text x={62 * SCALE} y={12 * SCALE} fill={NES.teal} fontSize={6 * SCALE} fontFamily="monospace">WEAPON</text>
      
      {/* Sword indicator */}
      {hasSword && (
        <>
          <rect x={72 * SCALE} y={22 * SCALE} width={4 * SCALE} height={16 * SCALE} fill={NES.grayLight} />
          <rect x={68 * SCALE} y={34 * SCALE} width={12 * SCALE} height={4 * SCALE} fill={NES.purple} />
        </>
      )}
      
      {/* Triforce / Stones display */}
      <rect x={100 * SCALE} y={10 * SCALE} width={50 * SCALE} height={42 * SCALE} fill={NES.purpleDark} stroke={NES.purple} strokeWidth={SCALE} />
      <text x={108 * SCALE} y={8 * SCALE} fill={NES.teal} fontSize={6 * SCALE} fontFamily="monospace">STONES</text>
      
      {/* Triangle outline */}
      <polygon 
        points={`${125 * SCALE},${16 * SCALE} ${140 * SCALE},${46 * SCALE} ${110 * SCALE},${46 * SCALE}`}
        fill="none"
        stroke={NES.grayDark}
        strokeWidth={SCALE}
      />
      
      {/* Top triangle - south/Privacy */}
      <polygon 
        points={`${125 * SCALE},${18 * SCALE} ${132 * SCALE},${30 * SCALE} ${118 * SCALE},${30 * SCALE}`}
        fill={stones.south ? STONE_DATA.south.color : NES.purpleDeep}
        stroke={stones.south ? NES.white : NES.grayDark}
        strokeWidth={1}
      />
      
      {/* Bottom left - west/IBRL */}
      <polygon 
        points={`${118 * SCALE},${32 * SCALE} ${125 * SCALE},${44 * SCALE} ${111 * SCALE},${44 * SCALE}`}
        fill={stones.west ? STONE_DATA.west.color : NES.purpleDeep}
        stroke={stones.west ? NES.white : NES.grayDark}
        strokeWidth={1}
      />
      
      {/* Bottom right - east/DeFi */}
      <polygon 
        points={`${132 * SCALE},${32 * SCALE} ${139 * SCALE},${44 * SCALE} ${125 * SCALE},${44 * SCALE}`}
        fill={stones.east ? STONE_DATA.east.color : NES.purpleDeep}
        stroke={stones.east ? NES.white : NES.grayDark}
        strokeWidth={1}
      />
      
      {/* Center - Genesis Stone (after boss) */}
      {gameComplete && (
        <polygon 
          points={`${125 * SCALE},${26 * SCALE} ${130 * SCALE},${34 * SCALE} ${120 * SCALE},${34 * SCALE}`}
          fill="#FFD700"
          stroke={NES.white}
          strokeWidth={1}
        >
          <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
        </polygon>
      )}
      
      {/* Score */}
      <text x={160 * SCALE} y={20 * SCALE} fill={NES.purple} fontSize={8 * SCALE} fontFamily="monospace">
        SCORE
      </text>
      <text x={160 * SCALE} y={36 * SCALE} fill={NES.teal} fontSize={10 * SCALE} fontFamily="monospace">
        {String(score).padStart(6, '0')}
      </text>
    </g>
  );

  const renderLink = () => {
    const { x, y, dir, attacking } = player;
    const sprites = attacking ? LINK_ATTACK : LINK_SPRITES;
    const sprite = sprites[dir] || sprites.down;
    const opacity = invincible ? 0.5 : 1;
    
    // Scale adjustments for mobile
    const spriteScale = isMobile ? 1.5 : 1;
    const swordOffsetMultiplier = isMobile ? 1.5 : 1;
    
    return (
      <g style={{ opacity }}>
        {/* Sword for left attack - render before sprite */}
        {attacking && hasSword && dir === 'left' && (
          <g>
            <rect x={(x - 14 * swordOffsetMultiplier) * SCALE} y={(GAME_Y + y + 5 * swordOffsetMultiplier) * SCALE} width={16 * swordOffsetMultiplier * SCALE} height={4 * swordOffsetMultiplier * SCALE} fill={NES.teal} />
            <rect x={(x - 18 * swordOffsetMultiplier) * SCALE} y={(GAME_Y + y + 6 * swordOffsetMultiplier) * SCALE} width={5 * swordOffsetMultiplier * SCALE} height={2 * swordOffsetMultiplier * SCALE} fill={NES.white} />
          </g>
        )}
        
        {/* Player sprite */}
        <PixelSprite x={x} y={GAME_Y + y} pixels={sprite} palette={LINK_PALETTE} isMobile={isMobile} />
        
        {/* Swords rendered after sprite so they appear on top */}
        {attacking && hasSword && dir === 'right' && (
          <g>
            <rect x={(x + 12 * swordOffsetMultiplier) * SCALE} y={(GAME_Y + y + 5 * swordOffsetMultiplier) * SCALE} width={16 * swordOffsetMultiplier * SCALE} height={4 * swordOffsetMultiplier * SCALE} fill={NES.teal} />
            <rect x={(x + 26 * swordOffsetMultiplier) * SCALE} y={(GAME_Y + y + 6 * swordOffsetMultiplier) * SCALE} width={5 * swordOffsetMultiplier * SCALE} height={2 * swordOffsetMultiplier * SCALE} fill={NES.white} />
          </g>
        )}
        {attacking && hasSword && dir === 'up' && (
          <g>
            <rect x={(x + 5 * swordOffsetMultiplier) * SCALE} y={(GAME_Y + y - 14 * swordOffsetMultiplier) * SCALE} width={4 * swordOffsetMultiplier * SCALE} height={16 * swordOffsetMultiplier * SCALE} fill={NES.teal} />
            <rect x={(x + 6 * swordOffsetMultiplier) * SCALE} y={(GAME_Y + y - 18 * swordOffsetMultiplier) * SCALE} width={2 * swordOffsetMultiplier * SCALE} height={5 * swordOffsetMultiplier * SCALE} fill={NES.white} />
          </g>
        )}
        {attacking && hasSword && dir === 'down' && (
          <g>
            <rect x={(x + 5 * swordOffsetMultiplier) * SCALE} y={(GAME_Y + y + 14 * swordOffsetMultiplier) * SCALE} width={4 * swordOffsetMultiplier * SCALE} height={16 * swordOffsetMultiplier * SCALE} fill={NES.teal} />
            <rect x={(x + 6 * swordOffsetMultiplier) * SCALE} y={(GAME_Y + y + 28 * swordOffsetMultiplier) * SCALE} width={2 * swordOffsetMultiplier * SCALE} height={5 * swordOffsetMultiplier * SCALE} fill={NES.white} />
          </g>
        )}
      </g>
    );
  };

  const renderLinkItemGet = () => {
    const { x, y } = player;
    const lift = Math.min(swordFrame * 0.6, 20);
    
    return (
      <g>
        <PixelSprite x={x} y={GAME_Y + y} pixels={LINK_ITEM_GET} palette={LINK_PALETTE} isMobile={isMobile} />
        {/* Sword above head */}
        <rect x={(x + 5) * SCALE} y={(GAME_Y + y - 8 - lift) * SCALE} width={4 * SCALE} height={14 * SCALE} fill={NES.grayLight} />
        <rect x={(x + 3) * SCALE} y={(GAME_Y + y - 8 - lift + 12) * SCALE} width={8 * SCALE} height={3 * SCALE} fill={NES.brownLight} />
        {/* Sparkles */}
        {swordFrame > 15 && (
          <>
            <rect x={(x - 4) * SCALE} y={(GAME_Y + y - 12 - lift) * SCALE} width={2 * SCALE} height={2 * SCALE} fill={NES.white} opacity={Math.sin(swordFrame * 0.4)} />
            <rect x={(x + 16) * SCALE} y={(GAME_Y + y - 8 - lift) * SCALE} width={2 * SCALE} height={2 * SCALE} fill={NES.white} opacity={Math.cos(swordFrame * 0.5)} />
            <rect x={(x + 6) * SCALE} y={(GAME_Y + y - 24 - lift) * SCALE} width={2 * SCALE} height={2 * SCALE} fill={NES.white} opacity={Math.sin(swordFrame * 0.3)} />
          </>
        )}
      </g>
    );
  };

  const renderMonster = (m) => {
    if (!m.alive) return null;
    const bounce = Math.sin(Date.now() / 150 + m.id) * 2;
    const sprites = { octorok: OCTOROK, moblin: MOBLIN, keese: KEESE };
    const sprite = sprites[m.sprite] || OCTOROK;
    return (
      <g key={m.id}>
        <PixelSprite x={m.x} y={GAME_Y + m.y + bounce} pixels={sprite} palette={ENEMY_PALETTES[m.type % 3]} isMobile={isMobile} />
      </g>
    );
  };

  const renderProjectiles = () => (
    <g>
      {projectiles.map(p => {
        const isVertical = p.dir === 'up' || p.dir === 'down';
        return (
          <g key={p.id}>
            {/* Plasma beam projectile */}
            <rect 
              x={(p.x) * SCALE} 
              y={(GAME_Y + p.y) * SCALE} 
              width={(isVertical ? 8 : 16) * SCALE} 
              height={(isVertical ? 16 : 8) * SCALE} 
              fill={NES.teal} 
            />
            <rect 
              x={(p.x + 2) * SCALE} 
              y={(GAME_Y + p.y + 2) * SCALE} 
              width={(isVertical ? 4 : 12) * SCALE} 
              height={(isVertical ? 12 : 4) * SCALE} 
              fill={NES.white} 
            />
            {/* Glow effect */}
            <rect 
              x={(p.x - 2) * SCALE} 
              y={(GAME_Y + p.y - 2) * SCALE} 
              width={(isVertical ? 12 : 20) * SCALE} 
              height={(isVertical ? 20 : 12) * SCALE} 
              fill={NES.teal}
              opacity={0.3}
            />
          </g>
        );
      })}
    </g>
  );

  const renderOverworld = () => {
    const screenData = SCREENS[screen] || SCREENS.overworld;
    const bgColor = screenData.bg;
    const bgDarkColor = screenData.bgDark;
    
    // Generate consistent stars based on screen name
    const stars = [];
    const seed = screen.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    for (let i = 0; i < 30; i++) {
      const x = ((seed * (i + 1) * 7) % NES_WIDTH);
      const y = ((seed * (i + 1) * 13) % GAME_HEIGHT);
      const size = (i % 3 === 0) ? 2 : 1;
      stars.push({ x, y, size });
    }
    
    return (
    <g>
      {/* Background */}
      <rect x={0} y={GAME_Y * SCALE} width={NES_WIDTH * SCALE} height={GAME_HEIGHT * SCALE} fill={bgColor} />
      
      {/* Stars */}
      {stars.map((star, i) => (
        <rect 
          key={i}
          x={(star.x) * SCALE} 
          y={(GAME_Y + star.y) * SCALE} 
          width={star.size * SCALE} 
          height={star.size * SCALE} 
          fill={i % 4 === 0 ? NES.teal : i % 3 === 0 ? NES.purple : NES.white}
          opacity={0.6 + (i % 4) * 0.1}
        />
      ))}
      
      {/* Ground pattern - grid */}
      {Array.from({ length: 12 }).map((_, row) =>
        Array.from({ length: 16 }).map((_, col) => (
          <rect
            key={`${row}-${col}`}
            x={col * 16 * SCALE}
            y={(GAME_Y + row * 16) * SCALE}
            width={16 * SCALE}
            height={16 * SCALE}
            fill="none"
            stroke={bgDarkColor}
            strokeWidth={1}
            opacity={0.3}
          />
        ))
      )}
      
      {/* Cave/Portal entrance (only on main overworld) - closes after all stones collected */}
      {screenData.hasCave && !bossPortalScreen && (
        <>
          <rect x={108 * SCALE} y={(GAME_Y - 4) * SCALE} width={40 * SCALE} height={24 * SCALE} fill={NES.purple} />
          <rect x={112 * SCALE} y={GAME_Y * SCALE} width={32 * SCALE} height={20 * SCALE} fill={NES.black} />
          {/* Portal glow */}
          <rect x={114 * SCALE} y={(GAME_Y + 2) * SCALE} width={28 * SCALE} height={16 * SCALE} fill={NES.purpleDark} opacity={0.5}>
            <animate attributeName="opacity" values="0.3;0.6;0.3" dur="1.5s" repeatCount="indefinite" />
          </rect>
        </>
      )}
      {/* Sealed cave after all stones collected */}
      {screenData.hasCave && bossPortalScreen && (
        <>
          <rect x={108 * SCALE} y={(GAME_Y - 4) * SCALE} width={40 * SCALE} height={24 * SCALE} fill={NES.purple} />
          <rect x={112 * SCALE} y={GAME_Y * SCALE} width={32 * SCALE} height={20 * SCALE} fill={NES.purpleDark} />
        </>
      )}
      
      {/* Walls - metallic space station style */}
      {screenData.walls.map((w, i) => (
        <g key={i}>
          <rect x={w.x * SCALE} y={(GAME_Y + w.y) * SCALE} width={w.w * SCALE} height={w.h * SCALE} fill={NES.purple} />
          <rect x={(w.x + 2) * SCALE} y={(GAME_Y + w.y + 2) * SCALE} width={(w.w - 4) * SCALE} height={(w.h - 4) * SCALE} fill={NES.purpleDark} />
        </g>
      ))}
      
      {/* Screen name indicator */}
      <text x={NES_WIDTH * SCALE - 8 * SCALE} y={(GAME_Y + 12) * SCALE} textAnchor="end" fill={NES.teal} fontSize={6 * SCALE} fontFamily="monospace" opacity={0.8}>
        {screenData.name || screen.toUpperCase()}
      </text>
      
      {/* Monsters */}
      {monsters.map(renderMonster)}
      
      {/* Heart on ground */}
      {heartOnGround && screen !== 'cave' && (
        <g>
          <rect x={(heartOnGround.x + 2) * SCALE} y={(GAME_Y + heartOnGround.y) * SCALE} width={4 * SCALE} height={4 * SCALE} fill={NES.teal}>
            <animate attributeName="opacity" values="0.7;1;0.7" dur="0.5s" repeatCount="indefinite" />
          </rect>
          <rect x={(heartOnGround.x + 6) * SCALE} y={(GAME_Y + heartOnGround.y) * SCALE} width={4 * SCALE} height={4 * SCALE} fill={NES.teal}>
            <animate attributeName="opacity" values="0.7;1;0.7" dur="0.5s" repeatCount="indefinite" />
          </rect>
          <rect x={(heartOnGround.x) * SCALE} y={(GAME_Y + heartOnGround.y + 4) * SCALE} width={12 * SCALE} height={4 * SCALE} fill={NES.teal}>
            <animate attributeName="opacity" values="0.7;1;0.7" dur="0.5s" repeatCount="indefinite" />
          </rect>
          <rect x={(heartOnGround.x + 2) * SCALE} y={(GAME_Y + heartOnGround.y + 8) * SCALE} width={8 * SCALE} height={4 * SCALE} fill={NES.teal}>
            <animate attributeName="opacity" values="0.7;1;0.7" dur="0.5s" repeatCount="indefinite" />
          </rect>
          <rect x={(heartOnGround.x + 4) * SCALE} y={(GAME_Y + heartOnGround.y + 12) * SCALE} width={4 * SCALE} height={2 * SCALE} fill={NES.teal}>
            <animate attributeName="opacity" values="0.7;1;0.7" dur="0.5s" repeatCount="indefinite" />
          </rect>
        </g>
      )}
      
      {/* Stone on ground when spawned */}
      {['west', 'east', 'south'].includes(screen) && stoneSpawned[screen] && !stones[screen] && !stonePickup && (
        <g>
          {/* Glowing platform */}
          <rect x={112 * SCALE} y={(GAME_Y + 100) * SCALE} width={32 * SCALE} height={8 * SCALE} fill={NES.purple} opacity={0.5} />
          {/* Triangle stone */}
          <polygon 
            points={`${128 * SCALE},${(GAME_Y + 80) * SCALE} ${140 * SCALE},${(GAME_Y + 98) * SCALE} ${116 * SCALE},${(GAME_Y + 98) * SCALE}`}
            fill={STONE_DATA[screen].color}
            stroke={NES.white}
            strokeWidth={2}
          >
            <animate attributeName="opacity" values="0.7;1;0.7" dur="1s" repeatCount="indefinite" />
          </polygon>
          {/* Sparkles */}
          <rect x={120 * SCALE} y={(GAME_Y + 75) * SCALE} width={2 * SCALE} height={2 * SCALE} fill={NES.white}>
            <animate attributeName="opacity" values="1;0;1" dur="0.5s" repeatCount="indefinite" />
          </rect>
          <rect x={134 * SCALE} y={(GAME_Y + 85) * SCALE} width={2 * SCALE} height={2 * SCALE} fill={NES.white}>
            <animate attributeName="opacity" values="0;1;0" dur="0.6s" repeatCount="indefinite" />
          </rect>
        </g>
      )}
      
      {/* Boss portal - appears at exit of screen where 3rd stone was collected */}
      {bossPortalScreen === screen && !stonePickup && (
        <g>
          {/* Portal position depends on which screen */}
          {bossPortalScreen === 'south' && (
            <>
              {/* Top exit portal */}
              <rect x={104 * SCALE} y={(GAME_Y + 2) * SCALE} width={48 * SCALE} height={18 * SCALE} fill={NES.purpleDeep}>
                <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
              </rect>
              <rect x={112 * SCALE} y={(GAME_Y + 4) * SCALE} width={32 * SCALE} height={12 * SCALE} fill={NES.teal} opacity={0.4}>
                <animate attributeName="opacity" values="0.3;0.6;0.3" dur="0.7s" repeatCount="indefinite" />
              </rect>
              <text x={128 * SCALE} y={(GAME_Y + 30) * SCALE} textAnchor="middle" fill={NES.purple} fontSize={6 * SCALE} fontFamily="monospace">
                ENTER THE VOID
              </text>
            </>
          )}
          {bossPortalScreen === 'west' && (
            <>
              {/* Right exit portal */}
              <rect x={(NES_WIDTH - 18) * SCALE} y={(GAME_Y + 64) * SCALE} width={18 * SCALE} height={48 * SCALE} fill={NES.purpleDeep}>
                <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
              </rect>
              <rect x={(NES_WIDTH - 14) * SCALE} y={(GAME_Y + 72) * SCALE} width={12 * SCALE} height={32 * SCALE} fill={NES.teal} opacity={0.4}>
                <animate attributeName="opacity" values="0.3;0.6;0.3" dur="0.7s" repeatCount="indefinite" />
              </rect>
              <text x={(NES_WIDTH - 40) * SCALE} y={(GAME_Y + 90) * SCALE} textAnchor="middle" fill={NES.purple} fontSize={5 * SCALE} fontFamily="monospace">
                VOID
              </text>
            </>
          )}
          {bossPortalScreen === 'east' && (
            <>
              {/* Left exit portal */}
              <rect x={0} y={(GAME_Y + 64) * SCALE} width={18 * SCALE} height={48 * SCALE} fill={NES.purpleDeep}>
                <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
              </rect>
              <rect x={2 * SCALE} y={(GAME_Y + 72) * SCALE} width={12 * SCALE} height={32 * SCALE} fill={NES.teal} opacity={0.4}>
                <animate attributeName="opacity" values="0.3;0.6;0.3" dur="0.7s" repeatCount="indefinite" />
              </rect>
              <text x={40 * SCALE} y={(GAME_Y + 90) * SCALE} textAnchor="middle" fill={NES.purple} fontSize={5 * SCALE} fontFamily="monospace">
                VOID
              </text>
            </>
          )}
        </g>
      )}
      
      {/* Stone pickup animation */}
      {stonePickup === screen && (
        <g>
          {/* Darkened background */}
          <rect x={0} y={GAME_Y * SCALE} width={NES_WIDTH * SCALE} height={GAME_HEIGHT * SCALE} fill="rgba(0,0,0,0.6)" />
          
          {/* Player holding stone */}
          <PixelSprite x={player.x} y={GAME_Y + player.y} pixels={LINK_ITEM_GET} palette={LINK_PALETTE} isMobile={isMobile} />
          
          {/* Stone above head, rising */}
          {(() => {
            const lift = Math.min(stoneFrame * 0.5, 20);
            const stoneColor = STONE_DATA[screen].color;
            return (
              <>
                <polygon 
                  points={`${(player.x + 7) * SCALE},${(GAME_Y + player.y - 10 - lift) * SCALE} ${(player.x + 14) * SCALE},${(GAME_Y + player.y - lift) * SCALE} ${(player.x) * SCALE},${(GAME_Y + player.y - lift) * SCALE}`}
                  fill={stoneColor}
                  stroke={NES.white}
                  strokeWidth={2}
                />
                {/* Sparkles */}
                {stoneFrame > 15 && (
                  <>
                    <rect x={(player.x - 6) * SCALE} y={(GAME_Y + player.y - 15 - lift) * SCALE} width={3 * SCALE} height={3 * SCALE} fill={NES.white} opacity={Math.sin(stoneFrame * 0.4)} />
                    <rect x={(player.x + 18) * SCALE} y={(GAME_Y + player.y - 10 - lift) * SCALE} width={3 * SCALE} height={3 * SCALE} fill={NES.white} opacity={Math.cos(stoneFrame * 0.5)} />
                    <rect x={(player.x + 5) * SCALE} y={(GAME_Y + player.y - 28 - lift) * SCALE} width={3 * SCALE} height={3 * SCALE} fill={stoneColor} opacity={Math.sin(stoneFrame * 0.3)} />
                  </>
                )}
              </>
            );
          })()}
          
          {/* Stone name text */}
          {stoneFrame > 25 && (
            <>
              <rect x={32 * SCALE} y={(GAME_Y + 130) * SCALE} width={192 * SCALE} height={32 * SCALE} fill={NES.black} stroke={STONE_DATA[screen].color} strokeWidth={2} />
              <text x={128 * SCALE} y={(GAME_Y + 146) * SCALE} textAnchor="middle" fill={STONE_DATA[screen].color} fontSize={10 * SCALE} fontFamily="monospace">
                {STONE_DATA[screen].name}
              </text>
              <text x={128 * SCALE} y={(GAME_Y + 158) * SCALE} textAnchor="middle" fill={NES.white} fontSize={7 * SCALE} fontFamily="monospace">
                {STONE_DATA[screen].desc}
              </text>
            </>
          )}
        </g>
      )}
      
      {/* Projectiles */}
      {renderProjectiles()}
      
      {/* Link - only if not in stone pickup animation */}
      {stonePickup !== screen && renderLink()}
      
      {/* Hint */}
      {!hasSword && screen === 'overworld' && (
        <text x={(NES_WIDTH / 2) * SCALE} y={(GAME_Y + GAME_HEIGHT - 24) * SCALE} textAnchor="middle" fill={NES.teal} fontSize={8 * SCALE} fontFamily="monospace">
          ENTER THE PORTAL
        </text>
      )}
      
      {/* Game Over */}
      {gameOver && (
        <g>
          <rect x={0} y={GAME_Y * SCALE} width={NES_WIDTH * SCALE} height={GAME_HEIGHT * SCALE} fill="rgba(0,0,0,0.85)" />
          <text x={(NES_WIDTH / 2) * SCALE} y={(GAME_Y + 70) * SCALE} textAnchor="middle" fill={NES.pink} fontSize={16 * SCALE} fontFamily="monospace">
            GAME OVER
          </text>
          <text x={(NES_WIDTH / 2) * SCALE} y={(GAME_Y + 100) * SCALE} textAnchor="middle" fill={NES.teal} fontSize={8 * SCALE} fontFamily="monospace">
            PRESS R TO RESTART
          </text>
        </g>
      )}
    </g>
  );
  };

  const renderCave = () => {
    const allStones = stones.west && stones.east && stones.south;
    
    // Final stone pickup animation
    if (finalStonePickup) {
      return (
        <g>
          <rect x={0} y={GAME_Y * SCALE} width={NES_WIDTH * SCALE} height={GAME_HEIGHT * SCALE} fill={NES.purpleDeep} />
          <rect x={0} y={GAME_Y * SCALE} width={NES_WIDTH * SCALE} height={GAME_HEIGHT * SCALE} fill="rgba(20,241,149,0.1)">
            <animate attributeName="opacity" values="0.05;0.2;0.05" dur="1s" repeatCount="indefinite" />
          </rect>
          
          <PixelSprite x={player.x} y={GAME_Y + player.y} pixels={LINK_ITEM_GET} palette={LINK_PALETTE} isMobile={isMobile} />
          
          {(() => {
            const lift = Math.min(stoneFrame * 0.5, 20);
            return (
              <>
                <polygon 
                  points={`${(player.x + 7) * SCALE},${(GAME_Y + player.y - 10 - lift) * SCALE} ${(player.x + 14) * SCALE},${(GAME_Y + player.y - lift) * SCALE} ${(player.x) * SCALE},${(GAME_Y + player.y - lift) * SCALE}`}
                  fill="#FFD700"
                  stroke={NES.white}
                  strokeWidth={2}
                />
                {stoneFrame > 15 && (
                  <>
                    <rect x={(player.x - 6) * SCALE} y={(GAME_Y + player.y - 15 - lift) * SCALE} width={3 * SCALE} height={3 * SCALE} fill={NES.white} opacity={Math.sin(stoneFrame * 0.4)} />
                    <rect x={(player.x + 18) * SCALE} y={(GAME_Y + player.y - 10 - lift) * SCALE} width={3 * SCALE} height={3 * SCALE} fill={NES.white} opacity={Math.cos(stoneFrame * 0.5)} />
                  </>
                )}
              </>
            );
          })()}
          
          {stoneFrame > 25 && (
            <>
              <rect x={32 * SCALE} y={(GAME_Y + 130) * SCALE} width={192 * SCALE} height={32 * SCALE} fill={NES.black} stroke="#FFD700" strokeWidth={2} />
              <text x={128 * SCALE} y={(GAME_Y + 146) * SCALE} textAnchor="middle" fill="#FFD700" fontSize={10 * SCALE} fontFamily="monospace">
                GENESIS STONE
              </text>
              <text x={128 * SCALE} y={(GAME_Y + 158) * SCALE} textAnchor="middle" fill={NES.white} fontSize={7 * SCALE} fontFamily="monospace">
                The Heart of Solana
              </text>
            </>
          )}
        </g>
      );
    }
    
    // Game complete overlay
    if (gameComplete && !showEnding) {
      return (
        <g>
          <rect x={0} y={GAME_Y * SCALE} width={NES_WIDTH * SCALE} height={GAME_HEIGHT * SCALE} fill={NES.purpleDeep} />
          <rect x={0} y={GAME_Y * SCALE} width={NES_WIDTH * SCALE} height={GAME_HEIGHT * SCALE} fill="rgba(255,215,0,0.1)">
            <animate attributeName="opacity" values="0.05;0.2;0.05" dur="1s" repeatCount="indefinite" />
          </rect>
          
          <polygon 
            points={`${128 * SCALE},${(GAME_Y + 50) * SCALE} ${170 * SCALE},${(GAME_Y + 120) * SCALE} ${86 * SCALE},${(GAME_Y + 120) * SCALE}`}
            fill="none"
            stroke={NES.white}
            strokeWidth={3}
          >
            <animate attributeName="opacity" values="0.5;1;0.5" dur="0.5s" repeatCount="indefinite" />
          </polygon>
          <polygon points={`${128 * SCALE},${(GAME_Y + 55) * SCALE} ${150 * SCALE},${(GAME_Y + 85) * SCALE} ${106 * SCALE},${(GAME_Y + 85) * SCALE}`} fill={STONE_DATA.south.color} />
          <polygon points={`${106 * SCALE},${(GAME_Y + 88) * SCALE} ${128 * SCALE},${(GAME_Y + 118) * SCALE} ${84 * SCALE},${(GAME_Y + 118) * SCALE}`} fill={STONE_DATA.west.color} />
          <polygon points={`${150 * SCALE},${(GAME_Y + 88) * SCALE} ${172 * SCALE},${(GAME_Y + 118) * SCALE} ${128 * SCALE},${(GAME_Y + 118) * SCALE}`} fill={STONE_DATA.east.color} />
          <polygon points={`${128 * SCALE},${(GAME_Y + 70) * SCALE} ${140 * SCALE},${(GAME_Y + 90) * SCALE} ${116 * SCALE},${(GAME_Y + 90) * SCALE}`} fill="#FFD700" />
          
          <text x={128 * SCALE} y={(GAME_Y + 145) * SCALE} textAnchor="middle" fill={NES.teal} fontSize={10 * SCALE} fontFamily="monospace">
            THE POWER IS YOURS...
          </text>
        </g>
      );
    }
    
    return (
    <g>
      <rect x={0} y={GAME_Y * SCALE} width={NES_WIDTH * SCALE} height={GAME_HEIGHT * SCALE} fill={NES.purpleDeep} />
      
      {caveWalls.map((w, i) => (
        <rect key={i} x={w.x * SCALE} y={(GAME_Y + w.y) * SCALE} width={w.w * SCALE} height={w.h * SCALE} fill={NES.purpleDark} />
      ))}
      
      {!boss && (
        <>
          <rect x={104 * SCALE} y={(GAME_Y + GAME_HEIGHT - 16) * SCALE} width={48 * SCALE} height={16 * SCALE} fill={NES.nebula} />
          <rect x={108 * SCALE} y={(GAME_Y + GAME_HEIGHT - 14) * SCALE} width={40 * SCALE} height={12 * SCALE} fill={NES.teal} opacity={0.3}>
            <animate attributeName="opacity" values="0.2;0.4;0.2" dur="1s" repeatCount="indefinite" />
          </rect>
        </>
      )}
      
      {[72, 184].map((tx, i) => (
        <g key={i}>
          <rect x={(tx - 2) * SCALE} y={(GAME_Y + 45) * SCALE} width={8 * SCALE} height={20 * SCALE} fill={NES.purple} />
          <rect x={(tx - 4) * SCALE} y={(GAME_Y + 35) * SCALE} width={12 * SCALE} height={12 * SCALE} fill={boss ? '#627EEA' : NES.teal}>
            <animate attributeName="opacity" values="0.6;1;0.6" dur="0.8s" repeatCount="indefinite" />
          </rect>
        </g>
      ))}
      
      {(!allStones || (bossHits >= 3 && !finalStone)) && !boss && (
        <g>
          <rect x={120 * SCALE} y={(GAME_Y + 44) * SCALE} width={16 * SCALE} height={20 * SCALE} fill={NES.purple} />
          <rect x={122 * SCALE} y={(GAME_Y + 36) * SCALE} width={12 * SCALE} height={10 * SCALE} fill={NES.teal} />
          <rect x={124 * SCALE} y={(GAME_Y + 40) * SCALE} width={2 * SCALE} height={2 * SCALE} fill={NES.black} />
          <rect x={130 * SCALE} y={(GAME_Y + 40) * SCALE} width={2 * SCALE} height={2 * SCALE} fill={NES.black} />
        </g>
      )}
      
      {/* BOSS - Ethereum Dragon */}
      {boss && bossHits < 3 && (
        <g style={{ opacity: boss.hit ? 0.4 : 1 }}>
          {/* Body */}
          <rect x={(boss.x + 8) * SCALE} y={(GAME_Y + boss.y + 16) * SCALE} width={24 * SCALE} height={20 * SCALE} fill="#627EEA" />
          
          {/* Left head - dies on first hit */}
          {bossHits < 1 && (
            <g>
              <rect x={(boss.x) * SCALE} y={(GAME_Y + boss.y + 8) * SCALE} width={12 * SCALE} height={14 * SCALE} fill="#627EEA" />
              <rect x={(boss.x + 2) * SCALE} y={(GAME_Y + boss.y + 12) * SCALE} width={3 * SCALE} height={3 * SCALE} fill="#FF0000" />
              <rect x={(boss.x + 7) * SCALE} y={(GAME_Y + boss.y + 12) * SCALE} width={3 * SCALE} height={3 * SCALE} fill="#FF0000" />
              <polygon points={`${(boss.x + 6) * SCALE},${(GAME_Y + boss.y + 4) * SCALE} ${(boss.x + 10) * SCALE},${(GAME_Y + boss.y + 10) * SCALE} ${(boss.x + 2) * SCALE},${(GAME_Y + boss.y + 10) * SCALE}`} fill="#FFFFFF" />
            </g>
          )}
          
          {/* Center head - dies on second hit */}
          {bossHits < 2 && (
            <g>
              <rect x={(boss.x + 14) * SCALE} y={(GAME_Y + boss.y) * SCALE} width={12 * SCALE} height={18 * SCALE} fill="#627EEA" />
              <rect x={(boss.x + 16) * SCALE} y={(GAME_Y + boss.y + 8) * SCALE} width={3 * SCALE} height={3 * SCALE} fill="#FF0000" />
              <rect x={(boss.x + 21) * SCALE} y={(GAME_Y + boss.y + 8) * SCALE} width={3 * SCALE} height={3 * SCALE} fill="#FF0000" />
              <polygon points={`${(boss.x + 20) * SCALE},${(GAME_Y + boss.y - 4) * SCALE} ${(boss.x + 25) * SCALE},${(GAME_Y + boss.y + 4) * SCALE} ${(boss.x + 15) * SCALE},${(GAME_Y + boss.y + 4) * SCALE}`} fill="#FFFFFF" />
              {/* Horns */}
              <rect x={(boss.x + 14) * SCALE} y={(GAME_Y + boss.y - 6) * SCALE} width={3 * SCALE} height={6 * SCALE} fill="#627EEA" />
              <rect x={(boss.x + 23) * SCALE} y={(GAME_Y + boss.y - 6) * SCALE} width={3 * SCALE} height={6 * SCALE} fill="#627EEA" />
            </g>
          )}
          
          {/* Right head - dies on third hit */}
          <g>
            <rect x={(boss.x + 28) * SCALE} y={(GAME_Y + boss.y + 8) * SCALE} width={12 * SCALE} height={14 * SCALE} fill="#627EEA" />
            <rect x={(boss.x + 30) * SCALE} y={(GAME_Y + boss.y + 12) * SCALE} width={3 * SCALE} height={3 * SCALE} fill="#FF0000" />
            <rect x={(boss.x + 35) * SCALE} y={(GAME_Y + boss.y + 12) * SCALE} width={3 * SCALE} height={3 * SCALE} fill="#FF0000" />
            <polygon points={`${(boss.x + 34) * SCALE},${(GAME_Y + boss.y + 4) * SCALE} ${(boss.x + 38) * SCALE},${(GAME_Y + boss.y + 10) * SCALE} ${(boss.x + 30) * SCALE},${(GAME_Y + boss.y + 10) * SCALE}`} fill="#FFFFFF" />
          </g>
          
          {/* Health bar */}
          <text x={(boss.x + 20) * SCALE} y={(GAME_Y + boss.y - 12) * SCALE} textAnchor="middle" fill="#627EEA" fontSize={6 * SCALE} fontFamily="monospace">ETH DRAGON</text>
          <rect x={(boss.x + 5) * SCALE} y={(GAME_Y + boss.y - 8) * SCALE} width={30 * SCALE} height={4 * SCALE} fill={NES.grayDark} />
          <rect x={(boss.x + 5) * SCALE} y={(GAME_Y + boss.y - 8) * SCALE} width={((3 - bossHits) / 3) * 30 * SCALE} height={4 * SCALE} fill="#FF0000" />
        </g>
      )}
      
      {bossProjectiles.map(proj => (
        <g key={proj.id}>
          <polygon points={`${proj.x * SCALE},${(GAME_Y + proj.y - 6) * SCALE} ${(proj.x + 6) * SCALE},${(GAME_Y + proj.y) * SCALE} ${proj.x * SCALE},${(GAME_Y + proj.y + 6) * SCALE} ${(proj.x - 6) * SCALE},${(GAME_Y + proj.y) * SCALE}`} fill="#627EEA" />
          <polygon points={`${proj.x * SCALE},${(GAME_Y + proj.y - 3) * SCALE} ${(proj.x + 3) * SCALE},${(GAME_Y + proj.y) * SCALE} ${proj.x * SCALE},${(GAME_Y + proj.y + 3) * SCALE} ${(proj.x - 3) * SCALE},${(GAME_Y + proj.y) * SCALE}`} fill="#FFFFFF" />
        </g>
      ))}
      
      {finalStone && !finalStonePickup && (
        <g>
          <rect x={112 * SCALE} y={(GAME_Y + 100) * SCALE} width={32 * SCALE} height={8 * SCALE} fill={NES.purple} opacity={0.5} />
          <polygon points={`${128 * SCALE},${(GAME_Y + 80) * SCALE} ${140 * SCALE},${(GAME_Y + 98) * SCALE} ${116 * SCALE},${(GAME_Y + 98) * SCALE}`} fill="#FFD700" stroke={NES.white} strokeWidth={2}>
            <animate attributeName="opacity" values="0.7;1;0.7" dur="1s" repeatCount="indefinite" />
          </polygon>
        </g>
      )}
      
      {!swordTaken && (
        <>
          <rect x={24 * SCALE} y={(GAME_Y + 10) * SCALE} width={208 * SCALE} height={18 * SCALE} fill={NES.black} stroke={NES.teal} strokeWidth={1} />
          <text x={128 * SCALE} y={(GAME_Y + 23) * SCALE} textAnchor="middle" fill={NES.teal} fontSize={7 * SCALE} fontFamily="monospace">THE VOID IS DANGEROUS. TAKE THIS.</text>
        </>
      )}
      
      {swordTaken && !allStones && (
        <>
          <rect x={16 * SCALE} y={(GAME_Y + 10) * SCALE} width={224 * SCALE} height={18 * SCALE} fill={NES.black} stroke={NES.teal} strokeWidth={1} />
          <text x={128 * SCALE} y={(GAME_Y + 23) * SCALE} textAnchor="middle" fill={NES.teal} fontSize={6 * SCALE} fontFamily="monospace">FIND THE 3 STONES TO COMPLETE YOUR QUEST</text>
        </>
      )}
      
      {allStones && boss && bossHits < 3 && (
        <>
          <rect x={16 * SCALE} y={(GAME_Y + 10) * SCALE} width={224 * SCALE} height={18 * SCALE} fill={NES.black} stroke="#627EEA" strokeWidth={1} />
          <text x={128 * SCALE} y={(GAME_Y + 23) * SCALE} textAnchor="middle" fill="#627EEA" fontSize={6 * SCALE} fontFamily="monospace">DEFEAT THE ETHEREUM DRAGON!</text>
        </>
      )}
      
      {bossHits >= 3 && finalStone && !finalStonePickup && (
        <>
          <rect x={16 * SCALE} y={(GAME_Y + 10) * SCALE} width={224 * SCALE} height={18 * SCALE} fill={NES.black} stroke="#FFD700" strokeWidth={1} />
          <text x={128 * SCALE} y={(GAME_Y + 23) * SCALE} textAnchor="middle" fill="#FFD700" fontSize={6 * SCALE} fontFamily="monospace">CLAIM THE GENESIS STONE!</text>
        </>
      )}
      
      {!swordTaken && (
        <g>
          <rect x={120 * SCALE} y={(GAME_Y + 104) * SCALE} width={16 * SCALE} height={8 * SCALE} fill={NES.purple} />
          <rect x={126 * SCALE} y={(GAME_Y + 88) * SCALE} width={4 * SCALE} height={18 * SCALE} fill={NES.teal} />
          <rect x={122 * SCALE} y={(GAME_Y + 100) * SCALE} width={12 * SCALE} height={4 * SCALE} fill={NES.purple} />
        </g>
      )}
      
      {/* Projectiles (sword beam) in cave */}
      {renderProjectiles()}
      
      {swordPickup ? renderLinkItemGet() : renderLink()}
      
      {swordPickup && swordFrame > 25 && (
        <>
          <rect x={40 * SCALE} y={(GAME_Y + 140) * SCALE} width={176 * SCALE} height={24 * SCALE} fill={NES.black} stroke={NES.teal} strokeWidth={1} />
          <text x={128 * SCALE} y={(GAME_Y + 156) * SCALE} textAnchor="middle" fill={NES.teal} fontSize={9 * SCALE} fontFamily="monospace">PLASMA BLADE ACQUIRED!</text>
        </>
      )}
      
      {/* Game Over in cave */}
      {gameOver && (
        <g>
          <rect x={0} y={GAME_Y * SCALE} width={NES_WIDTH * SCALE} height={GAME_HEIGHT * SCALE} fill="rgba(0,0,0,0.85)" />
          <text x={(NES_WIDTH / 2) * SCALE} y={(GAME_Y + 70) * SCALE} textAnchor="middle" fill={NES.pink} fontSize={16 * SCALE} fontFamily="monospace">
            GAME OVER
          </text>
          <text x={(NES_WIDTH / 2) * SCALE} y={(GAME_Y + 100) * SCALE} textAnchor="middle" fill={NES.teal} fontSize={8 * SCALE} fontFamily="monospace">
            PRESS R TO RESTART
          </text>
        </g>
      )}
    </g>
  );
  };

  return (
    <div className={`flex flex-col items-center min-h-screen ${isMobile ? 'justify-start' : 'justify-center'}`} style={{ 
      background: 'linear-gradient(180deg, #0a0a12 0%, #14111f 50%, #1a1030 100%)',
      padding: isMobile ? '8px 8px 120px 8px' : '16px'
    }}>
      {/* Title with Solana gradient */}
      <div className={`text-center ${isMobile ? 'mb-2' : 'mb-4'}`}>
        <h1 className={`font-bold ${isMobile ? 'text-xl mb-1' : 'text-4xl mb-2'}`} style={{ 
          fontFamily: 'monospace',
          background: 'linear-gradient(90deg, #9945FF 0%, #14F195 50%, #00D1FF 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textShadow: '0 0 30px rgba(153, 69, 255, 0.5)'
        }}>
          SOLQUEST
        </h1>
        <p className={`${isMobile ? 'text-xs' : 'text-sm'}`} style={{ color: '#14F195', opacity: 0.7 }}>A SOLANA SPACE ADVENTURE</p>
      </div>
      
      <svg
        width={isMobile ? '100%' : NES_WIDTH * SCALE}
        {...(isMobile ? {} : { height: NES_HEIGHT * SCALE })}
        viewBox={`0 0 ${NES_WIDTH * SCALE} ${NES_HEIGHT * SCALE}`}
        preserveAspectRatio="xMidYMid meet"
        style={{ 
          border: `${isMobile ? 2 : 4 * SCALE}px solid #9945FF`,
          boxShadow: '0 0 40px rgba(153, 69, 255, 0.4), inset 0 0 20px rgba(20, 241, 149, 0.1)',
          imageRendering: 'pixelated',
          maxWidth: '100%',
          ...(isMobile ? { height: 'auto' } : {}),
        }}
      >
        {startScreen ? (
          // START SCREEN
          <g>
            <rect x={0} y={0} width={NES_WIDTH * SCALE} height={NES_HEIGHT * SCALE} fill={NES.purpleDeep} />
            
            {/* Stars background */}
            {Array.from({ length: 40 }).map((_, i) => (
              <rect
                key={i}
                x={((i * 41) % NES_WIDTH) * SCALE}
                y={((i * 59) % NES_HEIGHT) * SCALE}
                width={2 * SCALE}
                height={2 * SCALE}
                fill={i % 3 === 0 ? NES.teal : i % 2 === 0 ? NES.purple : NES.white}
                opacity={0.3 + (i % 5) * 0.15}
              >
                <animate attributeName="opacity" values={`${0.3 + (i % 5) * 0.1};${0.7 + (i % 3) * 0.1};${0.3 + (i % 5) * 0.1}`} dur={`${1 + (i % 3)}s`} repeatCount="indefinite" />
              </rect>
            ))}
            
            {/* Title */}
            <text x={128 * SCALE} y={28 * SCALE} textAnchor="middle" fill="#FFD700" fontSize={18 * SCALE} fontFamily="monospace">
              SOLQUEST
            </text>
            <text x={128 * SCALE} y={42 * SCALE} textAnchor="middle" fill={NES.teal} fontSize={6 * SCALE} fontFamily="monospace">
              THE GENESIS STONES
            </text>
            
            {/* Hero portrait */}
            <g transform={`translate(${68 * SCALE}, ${48 * SCALE})`}>
              {HERO_PORTRAIT.map((row, y) => 
                row.split('').map((char, x) => {
                  if (char === '.' || !HERO_PALETTE[char]) return null;
                  return (
                    <rect
                      key={`${x}-${y}`}
                      x={x * 5 * SCALE}
                      y={y * 5 * SCALE}
                      width={5 * SCALE}
                      height={5 * SCALE}
                      fill={HERO_PALETTE[char]}
                    />
                  );
                })
              )}
            </g>
            
            {/* Hero name */}
            <text x={128 * SCALE} y={205 * SCALE} textAnchor="middle" fill={NES.purple} fontSize={14 * SCALE} fontFamily="monospace">
              MERT
            </text>
            
            {/* Press spacebar */}
            <text x={128 * SCALE} y={222 * SCALE} textAnchor="middle" fill={NES.white} fontSize={8 * SCALE} fontFamily="monospace">
              {isMobile ? 'TAP TO START' : 'PRESS SPACEBAR TO START'}
            </text>
            <text x={128 * SCALE} y={222 * SCALE} textAnchor="middle" fill={NES.teal} fontSize={8 * SCALE} fontFamily="monospace">
              <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
              {isMobile ? 'TAP TO START' : 'PRESS SPACEBAR TO START'}
            </text>
          </g>
        ) : showEnding ? (
          // ENDING SCREEN
          <g>
            <rect x={0} y={0} width={NES_WIDTH * SCALE} height={NES_HEIGHT * SCALE} fill={NES.purpleDeep} />
            
            {/* Stars background */}
            {Array.from({ length: 50 }).map((_, i) => (
              <rect
                key={i}
                x={((i * 37) % NES_WIDTH) * SCALE}
                y={((i * 53) % NES_HEIGHT) * SCALE}
                width={2 * SCALE}
                height={2 * SCALE}
                fill={i % 3 === 0 ? NES.teal : i % 2 === 0 ? NES.purple : NES.white}
                opacity={0.3 + (i % 5) * 0.15}
              >
                <animate attributeName="opacity" values={`${0.3 + (i % 5) * 0.1};${0.7 + (i % 3) * 0.1};${0.3 + (i % 5) * 0.1}`} dur={`${1 + (i % 3)}s`} repeatCount="indefinite" />
              </rect>
            ))}
            
            {/* Complete Triforce - 4 stones fitting together perfectly */}
            {/* Outer glow */}
            <polygon 
              points={`${128 * SCALE},${18 * SCALE} ${188 * SCALE},${98 * SCALE} ${68 * SCALE},${98 * SCALE}`}
              fill="none"
              stroke={NES.white}
              strokeWidth={3}
            >
              <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
            </polygon>
            
            {/* Top stone (purple/south) - points up */}
            <polygon 
              points={`${128 * SCALE},${20 * SCALE} ${158 * SCALE},${58 * SCALE} ${98 * SCALE},${58 * SCALE}`}
              fill={STONE_DATA.south.color}
            />
            
            {/* Bottom left stone (red/west) - points up */}
            <polygon 
              points={`${98 * SCALE},${58 * SCALE} ${128 * SCALE},${96 * SCALE} ${68 * SCALE},${96 * SCALE}`}
              fill={STONE_DATA.west.color}
            />
            
            {/* Bottom right stone (green/east) - points up */}
            <polygon 
              points={`${158 * SCALE},${58 * SCALE} ${188 * SCALE},${96 * SCALE} ${128 * SCALE},${96 * SCALE}`}
              fill={STONE_DATA.east.color}
            />
            
            {/* Genesis Stone - Center (inverted triangle filling the gap) */}
            <polygon 
              points={`${128 * SCALE},${96 * SCALE} ${158 * SCALE},${58 * SCALE} ${98 * SCALE},${58 * SCALE}`}
              fill="#FFD700"
            >
              <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" />
            </polygon>
            
            {/* Victory text */}
            <text x={128 * SCALE} y={115 * SCALE} textAnchor="middle" fill="#FFD700" fontSize={14 * SCALE} fontFamily="monospace">
              QUEST COMPLETE
            </text>
            
            <text x={128 * SCALE} y={138 * SCALE} textAnchor="middle" fill={NES.white} fontSize={7 * SCALE} fontFamily="monospace">
              YOU DEFEATED THE ETHEREUM DRAGON
            </text>
            <text x={128 * SCALE} y={150 * SCALE} textAnchor="middle" fill={NES.white} fontSize={7 * SCALE} fontFamily="monospace">
              AND CLAIMED THE GENESIS STONE
            </text>
            
            <text x={128 * SCALE} y={172 * SCALE} textAnchor="middle" fill={STONE_DATA.west.color} fontSize={6 * SCALE} fontFamily="monospace">
              IBRL • DEFI • PRIVACY • GENESIS
            </text>
            <text x={128 * SCALE} y={184 * SCALE} textAnchor="middle" fill={NES.purple} fontSize={6 * SCALE} fontFamily="monospace">
              THE PILLARS OF SOLANA
            </text>
            
            <text x={128 * SCALE} y={202 * SCALE} textAnchor="middle" fill={NES.grayLight} fontSize={8 * SCALE} fontFamily="monospace">
              FINAL SCORE: {score}
            </text>
            
            <text x={128 * SCALE} y={218 * SCALE} textAnchor="middle" fill={NES.teal} fontSize={6 * SCALE} fontFamily="monospace">
              {isMobile ? 'TAP RESTART TO PLAY AGAIN' : 'PRESS R TO PLAY AGAIN'}
            </text>
          </g>
        ) : (
          <>
            {renderHUD()}
            {screen === 'cave' ? renderCave() : renderOverworld()}
          </>
        )}
      </svg>
      
      {/* Desktop controls */}
      {!isMobile && (
        <div className="mt-4 text-sm text-center font-mono" style={{ color: '#9945FF' }}>
          <p>[ARROWS/WASD] MOVE • [SPACE/Z] ATTACK • [M] MUSIC {musicPlaying ? '♪ ON' : 'OFF'} • [R] RESTART</p>
          <p className="mt-1 text-xs" style={{ color: '#14F195', opacity: 0.6 }}>FULL HEALTH = PLASMA BEAM</p>
        </div>
      )}
      
      {/* Mobile controls */}
      {isMobile && (
        <div className="fixed bottom-0 left-0 right-0 p-3 flex justify-between items-end" style={{ pointerEvents: 'none' }}>
          {/* Virtual Joystick */}
          <div 
            ref={joystickRef}
            onTouchStart={handleJoystickStart}
            onTouchMove={handleJoystickMove}
            onTouchEnd={handleJoystickEnd}
            className="relative"
            style={{ 
              width: '110px', 
              height: '110px',
              pointerEvents: 'auto',
              touchAction: 'none',
            }}
          >
            {/* Joystick base */}
            <div 
              style={{
                position: 'absolute',
                width: '110px',
                height: '110px',
                borderRadius: '50%',
                background: 'rgba(153, 69, 255, 0.3)',
                border: '3px solid rgba(153, 69, 255, 0.6)',
                boxShadow: '0 0 20px rgba(153, 69, 255, 0.4)',
              }}
            />
            {/* Joystick knob */}
            <div 
              style={{
                position: 'absolute',
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #9945FF, #14F195)',
                border: '2px solid #fff',
                boxShadow: '0 0 15px rgba(20, 241, 149, 0.6)',
                left: `${32.5 + joystickPos.x * 0.92}px`,
                top: `${32.5 + joystickPos.y * 0.92}px`,
                transition: joystickActive ? 'none' : 'all 0.2s ease-out',
              }}
            />
          </div>
          
          {/* Action buttons */}
          <div className="flex flex-col gap-2 items-end">
            {/* Attack button - Large and prominent */}
            <button
              onTouchStart={(e) => { e.preventDefault(); handleMobileAttack(); }}
              className="rounded-full font-bold"
              style={{
                width: '90px',
                height: '90px',
                background: 'linear-gradient(135deg, #14F195, #00D1FF)',
                border: '4px solid #fff',
                boxShadow: '0 0 25px rgba(20, 241, 149, 0.8)',
                color: '#0a0a12',
                pointerEvents: 'auto',
                fontFamily: 'monospace',
                fontSize: '32px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '2px',
                touchAction: 'none',
              }}
            >
              ⚔️
              <div style={{ fontSize: '11px', fontWeight: 'bold' }}>ATTACK</div>
            </button>
            
            {/* Smaller utility buttons */}
            <div className="flex gap-2">
              {/* Restart button */}
              <button
                onTouchStart={(e) => { e.preventDefault(); handleMobileRestart(); }}
                className="rounded-full font-bold text-xs"
                style={{
                  width: '55px',
                  height: '55px',
                  background: 'linear-gradient(135deg, #9945FF, #7B2FE0)',
                  border: '2px solid #fff',
                  boxShadow: '0 0 15px rgba(153, 69, 255, 0.6)',
                  color: '#fff',
                  pointerEvents: 'auto',
                  fontFamily: 'monospace',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  gap: '2px',
                  touchAction: 'none',
                }}
              >
                🔄
                <div style={{ fontSize: '8px' }}>RESTART</div>
              </button>
              
              {/* Music button */}
              <button
                onTouchStart={(e) => { 
                  e.preventDefault(); 
                  const playing = bgMusic.toggle(); 
                  setMusicPlaying(playing);
                }}
                className="rounded-full font-bold text-xs"
                style={{
                  width: '55px',
                  height: '55px',
                  background: musicPlaying 
                    ? 'linear-gradient(135deg, #14F195, #0BC076)' 
                    : 'rgba(153, 69, 255, 0.3)',
                  border: '2px solid #fff',
                  boxShadow: musicPlaying 
                    ? '0 0 15px rgba(20, 241, 149, 0.6)' 
                    : '0 0 10px rgba(153, 69, 255, 0.4)',
                  color: musicPlaying ? '#0a0a12' : '#fff',
                  pointerEvents: 'auto',
                  fontFamily: 'monospace',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  gap: '2px',
                  touchAction: 'none',
                }}
              >
                {musicPlaying ? '🎵' : '🔇'}
                <div style={{ fontSize: '8px' }}>MUSIC</div>
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Mobile tap to start on start screen */}
      {isMobile && startScreen && (
        <div 
          className="fixed inset-0 z-50"
          style={{ pointerEvents: 'auto', touchAction: 'none' }}
          onTouchStart={(e) => {
            e.preventDefault();
            setStartScreen(false);
            spawnMonsters('overworld');
          }}
        />
      )}
    </div>
  );
}
