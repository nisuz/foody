// Lightweight shims to prevent editor TypeScript errors before dependencies are installed.
// These are temporary and safe to remove once you run `npm install` to get proper types.

declare module 'react' {
  const React: any
  export default React
  export const memo: any
  export const useState: any
  export const useEffect: any
  export type ReactNode = any
}

declare module 'next/link' {
  const Link: any
  export default Link
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any
  }
}
