// expo-router/testing-library registers extra jest matchers at runtime but
// ships an empty type declaration for them, so they have to be declared here.
declare global {
  namespace jest {
    // Must stay an interface: this relies on declaration merging with jest's own
    // Matchers, which a type alias cannot do.
    // eslint-disable-next-line ts/consistent-type-definitions
    interface Matchers<R> {
      toHavePathname: (pathname: string) => R;
      toHavePathnameWithParams: (pathname: string) => R;
      toHaveSegments: (segments: string[]) => R;
      toHaveSearchParams: (params: Record<string, string | string[]>) => R;
    }
  }
}

export {};
