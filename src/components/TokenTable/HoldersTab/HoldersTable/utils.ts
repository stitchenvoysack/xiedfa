// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Holder } from '@/components/Explore/types';

export type HolderInfo = Holder & {
  index: number;
  percentage?: number | undefined;
  balance?: number | undefined;
};
