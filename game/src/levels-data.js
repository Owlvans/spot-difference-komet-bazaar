// Level definitions: scene painter, time budget and the data-driven list
// of differences (panel coordinates, click radius, player-facing label).
import { drawMarketPanel } from "./scene-market.js";
import { drawGreenhousePanel } from "./scene-greenhouse.js";
import { drawObservatoryPanel } from "./scene-observatory.js";

export const PANEL_WIDTH = 580;
export const PANEL_HEIGHT = 520;

export const LEVELS = [
  {
    id: "comet-night-market",
    title: "Comet Night Market",
    difficulty: "Warm-up",
    seconds: 150,
    paintPanel: drawMarketPanel,
    differences: [
      { x: 498, y: 70, r: 46, label: "The moon is full on the right" },
      { x: 84, y: 108, r: 48, label: "Two balloons changed colour" },
      { x: 154, y: 74, r: 40, label: "A bunting flag is missing" },
      { x: 93, y: 347, r: 38, label: "The spice jar turned green" },
      { x: 472, y: 378, r: 50, label: "The market cat vanished" },
      { x: 278, y: 330, r: 48, label: "Oranges became plums" },
      { x: 205, y: 256, r: 44, label: "The teal lantern is gone" },
    ],
  },
  {
    id: "clockwork-greenhouse",
    title: "Clockwork Greenhouse",
    difficulty: "Trickier",
    seconds: 180,
    paintPanel: drawGreenhousePanel,
    differences: [
      { x: 290, y: 116, r: 60, label: "The clock tells a different time" },
      { x: 128, y: 168, r: 44, label: "The butterfly turned orange" },
      { x: 438, y: 238, r: 36, label: "A small coral gear is missing" },
      { x: 292, y: 296, r: 48, label: "The big flower turned gold" },
      { x: 87, y: 308, r: 38, label: "The pink bottle vanished" },
      { x: 470, y: 448, r: 54, label: "The watering can turned red" },
      { x: 150, y: 74, r: 42, label: "A hanging pot lost its stripe" },
      { x: 468, y: 94, r: 54, label: "The cloud started raining" },
    ],
  },
  {
    id: "deep-sea-observatory",
    title: "Deep-Sea Observatory",
    difficulty: "Expert",
    seconds: 210,
    paintPanel: drawObservatoryPanel,
    differences: [
      { x: 392, y: 138, r: 64, label: "The turtle's spots turned teal" },
      { x: 292, y: 430, r: 60, label: "The treasure chest is shut" },
      { x: 168, y: 468, r: 40, label: "The starfish turned violet" },
      { x: 118, y: 190, r: 54, label: "The jellyfish turned violet" },
      { x: 318, y: 262, r: 44, label: "One fish in the school is red" },
      { x: 74, y: 420, r: 54, label: "The coral turned teal" },
      { x: 518, y: 64, r: 50, label: "The right porthole lamp is dark" },
      { x: 468, y: 282, r: 36, label: "The biggest bubble is missing" },
      { x: 192, y: 378, r: 46, label: "The tall seaweed is shorter" },
      { x: 540, y: 316, r: 38, label: "The pearl in the anchor ring is gone" },
    ],
  },
];
