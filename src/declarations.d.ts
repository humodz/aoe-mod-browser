declare module 'debounce-async' {
  export default function debounce<
    Args extends unknown[], R
  >(fn: (...args: Args) => (Promise<R> | R), delay: number): (...args: Args) => Promise<R>;
}