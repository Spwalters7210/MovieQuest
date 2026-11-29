export const ROOMS = {
  "colony": {
    "title": "SPACE COLONY",
    "floor": 2704726,
    "trim": 1587017,
    "spawn": {
      "x": 640,
      "y": 530
    },
    "doors": [
      {
        "x": 170,
        "y": 330,
        "to": "lab",
        "spawn": {
          "x": 640,
          "y": 530
        },
        "label": "Research Laboratory"
      },
      {
        "x": 640,
        "y": 155,
        "to": "command",
        "spawn": {
          "x": 640,
          "y": 530
        },
        "label": "Command Center"
      },
      {
        "x": 1030,
        "y": 565,
        "to": "hangar",
        "spawn": {
          "x": 640,
          "y": 530
        },
        "label": "Cargo Hangar"
      }
    ],
    "props": [
      {
        "x": 640,
        "y": 335,
        "kind": "pills"
      },
      {
        "x": 1050,
        "y": 330,
        "kind": "vehicle"
      }
    ]
  },
  "lab": {
    "title": "RESEARCH LABORATORY",
    "floor": 3623776,
    "trim": 1587017,
    "spawn": {
      "x": 640,
      "y": 530
    },
    "doors": [
      {
        "x": 640,
        "y": 620,
        "to": "colony",
        "spawn": {
          "x": 280,
          "y": 350
        },
        "label": "Space Colony"
      }
    ],
    "props": [
      {
        "x": 640,
        "y": 300,
        "kind": "robot"
      }
    ]
  },
  "command": {
    "title": "COMMAND CENTER",
    "floor": 3623776,
    "trim": 1587017,
    "spawn": {
      "x": 640,
      "y": 530
    },
    "doors": [
      {
        "x": 640,
        "y": 620,
        "to": "colony",
        "spawn": {
          "x": 640,
          "y": 265
        },
        "label": "Space Colony"
      }
    ],
    "props": [
      {
        "x": 640,
        "y": 300,
        "kind": "computer"
      }
    ]
  },
  "hangar": {
    "title": "CARGO HANGAR",
    "floor": 3623776,
    "trim": 1587017,
    "spawn": {
      "x": 640,
      "y": 530
    },
    "doors": [
      {
        "x": 640,
        "y": 620,
        "to": "colony",
        "spawn": {
          "x": 930,
          "y": 455
        },
        "label": "Space Colony"
      }
    ],
    "props": [
      {
        "x": 640,
        "y": 300,
        "kind": "egg"
      }
    ]
  }
};
