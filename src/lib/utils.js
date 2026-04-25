// Tiny class-name joiner — avoids bringing in clsx/tailwind-merge as new deps.
// Sufficient for combining static + conditional classes in our /components/ui pieces.
export function cn(...args) {
  return args
    .flat(Infinity)
    .filter((value) => typeof value === 'string' && value.length > 0)
    .join(' ')
}
