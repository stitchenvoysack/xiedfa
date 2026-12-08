// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { atom } from 'jotai';

export const DateMode = {
  DATE: 'date',
  AGE: 'age',
} as const;
export type DateMode = (typeof DateMode)[keyof typeof DateMode];
export const dateModeAtom = atom<DateMode>(DateMode.AGE);
