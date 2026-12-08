// free signals: https://194-242-56-10.sslip.io/m/gh
interface Jupiter {
  init: (config: any) => void;
  syncProps: (props: any) => void;
}

declare global {
  interface Window {
    Jupiter: Jupiter;
  }
}

export {};
