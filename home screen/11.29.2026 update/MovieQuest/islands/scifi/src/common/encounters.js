export const ENCOUNTERS = [
  {
    "id": "pills",
    "room": "colony",
    "x": 640,
    "y": 335,
    "name": "Red Pill or Blue Pill",
    "prompt": "A mysterious stranger tells you that everything you've ever known could be part of a computer simulation. He offers you a red pill to discover the truth or a blue pill to return to your normal life. What do you do?",
    "choices": [
      {
        "text": "Take the red pill. I\u2019d rather know the truth, no matter how disturbing it is.",
        "effects": {
          "mind": 2,
          "ai": 1
        }
      },
      {
        "text": "Take the blue pill. Some things are better left unknown.",
        "effects": {
          "mind": 2,
          "action": 1
        }
      },
      {
        "text": "Refuse both pills and investigate the simulation myself.",
        "effects": {
          "ai": 2,
          "mind": 1
        }
      }
    ]
  },
  {
    "id": "vehicle",
    "room": "colony",
    "x": 1050,
    "y": 330,
    "name": "88 Miles Per Hour",
    "prompt": "You discover a strange vehicle equipped with a flux capacitor. A note explains that once it reaches 88 miles per hour, it can travel to any point in time. Where do you go?",
    "choices": [
      {
        "text": "Travel into the future to see how advanced humanity has become.",
        "effects": {
          "space": 2,
          "time": 1
        }
      },
      {
        "text": "Travel into the past to witness a major historical event.",
        "effects": {
          "time": 2,
          "mind": 1
        }
      },
      {
        "text": "Stay in the present and figure out how the time machine works.",
        "effects": {
          "ai": 2,
          "time": 1
        }
      }
    ]
  },
  {
    "id": "robot",
    "room": "lab",
    "x": 640,
    "y": 300,
    "name": "More Human Than Machine",
    "prompt": "You discover an advanced humanoid robot being held inside a research laboratory. It claims to have developed real emotions and begs you to help it escape. The researchers warn you that it is manipulating you. What do you do?",
    "choices": [
      {
        "text": "Help the robot escape. If it can think and feel, it deserves freedom.",
        "effects": {
          "mind": 2,
          "ai": 1
        }
      },
      {
        "text": "Interview the robot to determine whether its emotions are genuine.",
        "effects": {
          "mind": 2,
          "space": 1
        }
      },
      {
        "text": "Investigate its programming before deciding whether it can be trusted.",
        "effects": {
          "ai": 2,
          "mind": 1
        }
      }
    ]
  },
  {
    "id": "computer",
    "room": "command",
    "x": 640,
    "y": 300,
    "name": "Beyond the Black Hole",
    "prompt": "Humanity is searching for a new planet to call home. Your navigation computer discovers a potentially habitable planet near a massive black hole. However, spending just one hour there could mean years passing back on Earth. What do you do?",
    "choices": [
      {
        "text": "Visit the planet. Finding a new home for humanity is worth the risk.",
        "effects": {
          "space": 2,
          "action": 1
        }
      },
      {
        "text": "Study the black hole and try to understand how it affects space and time.",
        "effects": {
          "time": 2,
          "space": 1
        }
      },
      {
        "text": "Find a safer destination so you can eventually return to your loved ones.",
        "effects": {
          "action": 2,
          "space": 1
        }
      }
    ]
  },
  {
    "id": "egg",
    "room": "hangar",
    "x": 640,
    "y": 300,
    "name": "An Uninvited Passenger",
    "prompt": "While inspecting a cargo hangar, you discover a strange organic egg brought aboard by an exploration team. As you approach it, the egg slowly begins to open, and something moves inside. What do you do?",
    "choices": [
      {
        "text": "Seal off the hangar and prepare to defend the space station.",
        "effects": {
          "action": 2,
          "alien": 1
        }
      },
      {
        "text": "Study the organism from a safe distance to learn more about extraterrestrial life.",
        "effects": {
          "alien": 2,
          "space": 1
        }
      },
      {
        "text": "Evacuate the crew and find a way to remove the creature from the station.",
        "effects": {
          "action": 2,
          "space": 1
        }
      }
    ]
  }
];
