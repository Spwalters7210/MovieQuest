// Five original comedy scenarios referencing familiar films.
export const ENCOUNTERS = [
  {
    "id": "tiger",
    "room": "suite",
    "x": 910,
    "y": 295,
    "name": "The Unexpected Bathroom Guest",
    "prompt": "You wake up in your hotel suite with no memory of last night. There’s a tiger in the bathroom, and your friend just realized it belongs to Mike Tyson. What do you do?",
    "choices": [
      {
        "text": "Find Mike Tyson and hope he’s in a good mood.",
        "effects": {
          "awkward": 2,
          "absurd": 1
        }
      },
      {
        "text": "Make your friends return the tiger. This is definitely their fault.",
        "effects": {
          "absurd": 2,
          "chaos": 1
        }
      },
      {
        "text": "Forget everything else and try to figure out what happened last night.",
        "effects": {
          "chaos": 2,
          "heart": 1
        }
      }
    ]
  },
  {
    "id": "suitcase",
    "room": "suite",
    "x": 635,
    "y": 335,
    "name": "The Mystery Suitcase",
    "prompt": "You discover a suitcase filled with cash that someone left behind. Your best friend suggests spending the money and replacing it with handwritten IOUs. What do you do?",
    "choices": [
      {
        "text": "Go on the greatest shopping spree Vegas has ever seen.",
        "effects": {
          "chaos": 2,
          "absurd": 1
        }
      },
      {
        "text": "Track down the owner, even if it means going on a ridiculous road trip.",
        "effects": {
          "heart": 2,
          "chaos": 1
        }
      },
      {
        "text": "Let your friend handle everything and watch the disaster unfold.",
        "effects": {
          "absurd": 2,
          "awkward": 1
        }
      }
    ]
  },
  {
    "id": "slots",
    "room": "casino",
    "x": 330,
    "y": 310,
    "name": "Is This Part of the Game?",
    "prompt": "Your friends have organized a mystery game at the casino. Suddenly, two mysterious men grab your friend and drag him out of the building. Everyone starts applauding, but you’re not entirely sure this is part of the game. What do you do?",
    "choices": [
      {
        "text": "Chase after them. You’re determined to win this game.",
        "effects": {
          "chaos": 2,
          "absurd": 1
        }
      },
      {
        "text": "Ask the casino staff if kidnappings are included in the entertainment package.",
        "effects": {
          "absurd": 2,
          "awkward": 1
        }
      },
      {
        "text": "Gather your friends and come up with a rescue plan.",
        "effects": {
          "heart": 2,
          "chaos": 1
        }
      }
    ]
  },
  {
    "id": "flowers",
    "room": "chapel",
    "x": 320,
    "y": 310,
    "name": "The Wedding Crashers",
    "prompt": "You and your friend sneak into a wedding for the free food. Everything is going perfectly until the bride’s father asks how you know the family and hands you a microphone to give a speech. What do you do?",
    "choices": [
      {
        "text": "Make up an elaborate story about growing up with the groom.",
        "effects": {
          "absurd": 2,
          "chaos": 1
        }
      },
      {
        "text": "Give an emotional speech about love and hope nobody asks questions.",
        "effects": {
          "heart": 2,
          "awkward": 1
        }
      },
      {
        "text": "Hand the microphone to your friend and slowly disappear.",
        "effects": {
          "awkward": 2,
          "absurd": 1
        }
      }
    ]
  },
  {
    "id": "booth",
    "room": "diner",
    "x": 320,
    "y": 310,
    "name": "The McLovin Incident",
    "prompt": "You’re grabbing breakfast with your friends when one of them proudly shows you his fake ID. It has no first name, no last name, and simply says McLovin. Moments later, two police officers walk into the diner. What do you do?",
    "choices": [
      {
        "text": "Introduce your friend to the officers as McLovin.",
        "effects": {
          "absurd": 2,
          "chaos": 1
        }
      },
      {
        "text": "Pretend you’ve never met him before.",
        "effects": {
          "awkward": 2,
          "absurd": 1
        }
      },
      {
        "text": "Help your friend come up with a ridiculous cover story.",
        "effects": {
          "heart": 2,
          "chaos": 1
        }
      }
    ]
  }
];
