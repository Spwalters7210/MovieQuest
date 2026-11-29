export const ENCOUNTERS = [
  {
    "id": "phone",
    "room": "town",
    "x": 612.8,
    "y": 311.6,
    "name": "What\u2019s Your Favorite Scary Movie?",
    "prompt": "While walking through the abandoned town, you hear a telephone ringing. You answer it, and a mysterious voice asks you what your favorite scary movie is. Before you can respond, the caller tells you they're watching you. What do you do?",
    "choices": [
      {
        "text": "Find something to defend yourself with and prepare for whatever happens next.",
        "effects": {
          "slasher": 2,
          "suspense": 1
        }
      },
      {
        "text": "Keep the caller talking while trying to figure out who they are.",
        "effects": {
          "psychological": 2,
          "slasher": 1
        }
      },
      {
        "text": "Search the surrounding area to see if you can spot anyone watching you.",
        "effects": {
          "suspense": 2,
          "creature": 1
        }
      }
    ]
  },
  {
    "id": "balloon",
    "room": "town",
    "x": 918.8,
    "y": 383.0,
    "name": "The Red Balloon",
    "prompt": "You notice a red balloon floating near a sewer drain. A voice from below calls you by name and offers you something you've always wanted. You can just barely make out a clown smiling in the darkness. What do you do?",
    "choices": [
      {
        "text": "Investigate what's hiding in the sewer.",
        "effects": {
          "creature": 2,
          "suspense": 1
        }
      },
      {
        "text": "Try to understand how the creature knows your deepest desires and fears.",
        "effects": {
          "psychological": 2,
          "creature": 1
        }
      },
      {
        "text": "Find a way to lure the creature out and confront it.",
        "effects": {
          "action": 2,
          "creature": 1
        }
      }
    ]
  },
  {
    "id": "doll",
    "room": "house",
    "x": 640,
    "y": 384,
    "name": "The Doll That Moves",
    "prompt": "While exploring an old house, you notice a creepy doll sitting in a chair. You leave the room for a moment, and when you return, the doll is sitting somewhere completely different. Nobody else is in the house. What do you do?",
    "choices": [
      {
        "text": "Search the house for clues about its previous owners.",
        "effects": {
          "psychological": 2,
          "supernatural": 1
        }
      },
      {
        "text": "Find someone who understands paranormal activity and ask for help.",
        "effects": {
          "supernatural": 2,
          "psychological": 1
        }
      },
      {
        "text": "Set up a camera and wait to see if the doll moves again.",
        "effects": {
          "suspense": 2,
          "supernatural": 1
        }
      }
    ]
  },
  {
    "id": "book",
    "room": "cabin",
    "x": 775,
    "y": 448,
    "name": "The Book of the Dead",
    "prompt": "You discover an ancient book inside an isolated cabin. You read a strange passage out loud, and suddenly something begins violently shaking the cabin. You hear disturbing noises coming from the surrounding woods. What do you do?",
    "choices": [
      {
        "text": "Read through the book to figure out how to reverse whatever was summoned.",
        "effects": {
          "supernatural": 2,
          "psychological": 1
        }
      },
      {
        "text": "Grab the nearest weapon and prepare to fight whatever is outside.",
        "effects": {
          "action": 2,
          "supernatural": 1
        }
      },
      {
        "text": "Escape the cabin and try to find your way out of the woods.",
        "effects": {
          "suspense": 2,
          "creature": 1
        }
      }
    ]
  },
  {
    "id": "tv",
    "room": "hospital",
    "x": 665,
    "y": 520,
    "name": "I Want to Play a Game",
    "prompt": "You enter an abandoned hospital room, and the door locks behind you. An old television turns on, revealing a strange puppet that says, \"I want to play a game.\" You\u2019re told that you have five minutes to escape. What do you do?",
    "choices": [
      {
        "text": "Carefully examine the room and try to solve the puzzle.",
        "effects": {
          "psychological": 2,
          "suspense": 1
        }
      },
      {
        "text": "Look for something that could help you force the door open.",
        "effects": {
          "suspense": 2,
          "action": 1
        }
      },
      {
        "text": "Listen to the recording for hidden clues about why you were chosen.",
        "effects": {
          "suspense": 2,
          "psychological": 1
        }
      }
    ]
  }
];
