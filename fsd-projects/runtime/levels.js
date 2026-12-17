// === LEVELS DEFINITIONS ===
// TODOs 7, 11, and 12 will require changes to this section

// draws the correct level (1,2 or 3)
const LEVELS = [
  {
    name: "Level 1",
    speed: 2,
    gameObjects: [
      // level 1 challenges to overcome
      { type: "obstacle", kind: "own_spikes", x: 1990, y: groundY }, 
       { type: "obstacle", kind: "spikes", x: 1200, y: groundY }, 
      { type: "obstacle", kind: "spikes", x: 800, y: groundY - 130 }, 
      { type: "enemy", kind: "turtle", x: 2950, y: groundY }, // level 1 enemy
      // level 1 heal up 
      { type: "powerup", kind: "heart", x: 1600, y: groundY - 50 }, 
     
      { 
      
        // level 1 plaforms setup
        type: "platform",
        kind: "basicPlatform",
        x: 800,
        y: groundY - 80,
        contactHealthChange: 0,
      },
      { type: "platform", kind: "basicPlatform", x: 1100, y: groundY - 70 },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1300,
        y: groundY - 70,
        contactHealthChange: 0,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1750,
        y: groundY - 70,
        hp: 0,
      },
      // level 1 finish
      { type: "goal", kind: "flag", x: 3000, y: groundY },
    ],
  },
  {
    name: "Level 2",
    speed: 3, // level 2 hallebot speed
    // level 2 game objects 
    gameObjects: [
      { type: "obstacle", kind: "spikes", x: 800, y: groundY },
      { type: "obstacle", kind: "lazer", x: 1700, y: groundY },
      { type: "enemy", kind: "squid", x: 2000, y: groundY },
      { type: "powerup", kind: "medkit", x: 1800, y: groundY - 50 }, 
      { // level 2 platform setup 
        type: "platform",
        kind: "basicPlatform",
        x: 800,
        y: groundY - 70,
        contactHealthChange: 0,
      },
      { type: "platform", kind: "basicPlatform", x: 600, y: groundY - 40 },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1000,
        y: groundY - 40,
        contactHealthChange: -10,
      },
      
      // level 2 goal to finish 
      { type: "goal", kind: "flag", x: 2700, y: groundY },
    ],
  },

  { // level 3 
    name: "Level 3",
    speed: 4, // level 3 hallebot speed
    gameObjects: [ // level 3 challenges 
      { type: "obstacle", kind: "spikes", x: 800, y: groundY }, 
      { type: "enemy", kind: "bug", x: 1500, y: groundY },
      // level 3 powerup 
      { type: "powerup", kind: "add_points", x: 1200, y: groundY - 50 },
      { // level 3 platform setup 
        type: "platform",
        kind: "basicPlatform",
        x: 800,
        y: groundY - 60,
        contactHealthChange: -5,
      },
      { type: "platform", kind: "basicPlatform", x: 600, y: groundY - 40 },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1000,
        y: groundY - 40,
        contactHealthChange: -10,
      },
      
      // level 3 goal 
      { type: "goal", kind: "flag", x: 2700, y: groundY },
    ],
  },
];




let currentLevel = LEVELS[0];
let currentLevelIndex = 0;
// === END LEVELS DEFINITIONS ===

// === DEFAULT VALUES FOR EACH "type" AND "kind" OF OBJECT (STUDENT-EDITABLE) ===
const DEFAULT_VALUES = {
 
  obstacle: {
    spikes: {
      imageUrl: "images/interactable/own_spikes.png",
      width: 48,
      height: 48,
      hitWidth: 40,
      hitHeight: 44,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: 0,
      contactHealthChange: -20,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: false,
    },

  
    lazer: {
      imageUrl: "images/interactable/lazer.png",
      width: 48,
      height: 48,
      hitWidth: 40,
      hitHeight: 44,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: 0,
      contactHealthChange: -20,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: false,
    },
  },
  enemy: {
    turtle: {
      imageUrl: "images/interactable/turtle.png",
      width: 75,
      height: 75,
      hitWidth: 75,
      hitHeight: 75,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 75,
      contactHealthChange: -25,
      contactScoreChange: 0,
      projectileHealthChange: 25,
      projectileScoreChange: 50,
      hp: 3,
      collect: false,
    },
  
  squid: {
      imageUrl: "images/interactable/squid.png",
      width: 75,
      height: 75,
      hitWidth: 75,
      hitHeight: 75,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 75,
      contactHealthChange: -40,
      contactScoreChange: 20,
      projectileHealthChange: 25,
      projectileScoreChange: 50,
      hp: 3,
      collect: false,
    },
  },
  powerup: {
    healthUp: {
      imageUrl: "images/interactable/health-up.png",
      width: 32,
      height: 32,
      hitWidth: 32,
      hitHeight: 32,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 32,
      contactHealthChange: +20,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 30,
      hp: 0,
      collect: true,
    },
    heart: {
      imageUrl: "images/interactable/heart.png",
      width: 32,
      height: 32,
      hitWidth: 32,
      hitHeight: 32,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 32,
      contactHealthChange: +10,
      contactScoreChange: 10,
      projectileHealthChange: 0,
      projectileScoreChange: 15,
      hp: 0,
      collect: true,
    },
    medkit: {
      imageUrl: "images/interactable/medkit.png",
      width: 32,
      height: 32,
      hitWidth: 32,
      hitHeight: 32,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 32,
      contactHealthChange: +20,
      contactScoreChange: 10,
      projectileHealthChange: 0,
      projectileScoreChange: 30,
      hp: 0,
      collect: true,
    },

    add_points: {
      imageUrl: "images/interactable/add_points.png",
      width: 32,
      height: 32,
      hitWidth: 32,
      hitHeight: 32,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 32,
      contactHealthChange: 0,
      contactScoreChange: 50,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: true,
    },
  },
  goal: {
    flag: {
      imageUrl: "images/interactable/flag.png",
      width: 100,
      height: 100,
      hitWidth: 100,
      hitHeight: 100,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: 0,
      contactHealthChange: 0,
      contactScoreChange: +100,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: true,
    },
  },
  platform: {
    basicPlatform: {
      imageUrl: "images/interactable/basic-platform.png",
      width: 200,
      height: 50,
      hitWidth: 200,
      hitHeight: 50,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 50,
      contactHealthChange: 0,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: Infinity,
      collect: false,
    },

    
  },
}
// === END DEFAULT VALUES ===
