import type { User, Offer, Card, Cafe } from "../types/Api";

export const MOCK_USER: User = { username: "Andrei", type: "customer" };

export const MOCK_CAFE: Cafe = { username: "Andrei's Cafe", type: "cafe" };

export const MOCK_OFFERS: Offer[] = [
  {
    id: "o1",
    title: "10% off next coffee",
    subtitle: "Until Sep 30",
    image: "https://picsum.photos/200/120?1",
    stamps: 1,
  },
  {
    id: "o2",
    title: "Double stamps Tuesday",
    subtitle: "This week only",
    image: "https://picsum.photos/200/120?2",
    stamps: 2,
  },
  {
    id: "o3",
    title: "Free pastry",
    subtitle: "When you buy 3",
    image: "https://picsum.photos/200/120?3",
    stamps: 3,
  },
];

export const MOCK_CARDS: Card[] = [
  {
    id: "c1",
    brand: "Coffee Club",
    progress: 72,
    target: 100,
    stamps: 7,
    totalStamps: 10,
  },
  {
    id: "c2",
    brand: "Bakery Bonus",
    progress: 92,
    target: 100,
    stamps: 11,
    totalStamps: 12,
  },
  {
    id: "c3",
    brand: "Sushi Rewards",
    progress: 45,
    target: 100,
    stamps: 4,
    totalStamps: 9,
  },
  {
    id: "c4",
    brand: "Pizza",
    progress: 98,
    target: 100,
    stamps: 9,
    totalStamps: 9,
  },
];
