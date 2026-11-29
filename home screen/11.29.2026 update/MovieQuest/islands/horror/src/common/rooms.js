export const ROOMS = {
  "town": {
    "title": "ABANDONED TOWN",
    "floor": 3423552,
    "trim": 2107691,
    "spawn": {
      "x": 640.0,
      "y": 621.0
    },
    "doors": [
      {
        "x": 368.0,
        "y": 264.0,
        "to": "house",
        "spawn": {
          "x": 848,
          "y": 306
        },
        "label": "Haunted House"
      },
      {
        "x": 640.0,
        "y": 149.25,
        "to": "cabin",
        "spawn": {
          "x": 504,
          "y": 360
        },
        "label": "Forest Cabin"
      },
      {
        "x": 871.2,
        "y": 277.6,
        "to": "hospital",
        "spawn": {
          "x": 416,
          "y": 265
        },
        "label": "Hospital"
      }
    ],
    "props": [
      {
        "x": 612.8,
        "y": 311.6,
        "kind": "phone"
      },
      {
        "x": 918.8,
        "y": 383.0,
        "kind": "balloon"
      }
    ]
  },
  "house": {
    "title": "HAUNTED HOUSE",
    "floor": 4800830,
    "trim": 2696747,
    "spawn": {
      "x": 848,
      "y": 306
    },
    "doors": [
      {
        "x": 848,
        "y": 270,
        "to": "town",
        "spawn": {
          "x": 368.0,
          "y": 293.75
        },
        "label": "Abandoned Town"
      }
    ],
    "props": [
      {
        "x": 640,
        "y": 384,
        "kind": "doll"
      }
    ]
  },
  "cabin": {
    "title": "FOREST CABIN",
    "floor": 4800830,
    "trim": 2696747,
    "spawn": {
      "x": 504,
      "y": 360
    },
    "doors": [
      {
        "x": 504,
        "y": 312,
        "to": "town",
        "spawn": {
          "x": 640.0,
          "y": 179.0
        },
        "label": "Abandoned Town"
      }
    ],
    "props": [
      {
        "x": 775,
        "y": 448,
        "kind": "book"
      }
    ]
  },
  "hospital": {
    "title": "ABANDONED HOSPITAL",
    "floor": 4279117,
    "trim": 2696747,
    "spawn": {
      "x": 416,
      "y": 265
    },
    "doors": [
      {
        "x": 416,
        "y": 238,
        "to": "town",
        "spawn": {
          "x": 871.2,
          "y": 307.35
        },
        "label": "Abandoned Town"
      }
    ],
    "props": [
      {
        "x": 665,
        "y": 520,
        "kind": "tv"
      }
    ]
  }
};
