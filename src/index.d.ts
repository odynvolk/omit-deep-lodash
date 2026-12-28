type KeyList = string | readonly string[];
type Keys<T> = T extends readonly string[] ? T[number] : T;

type DeepOmit<T, K> =
  T extends Date | RegExp | Function ? T :
  T extends readonly unknown[] ? { [I in keyof T]: DeepOmit<T[I], K> } :
  T extends object ? string extends K
    ? { [P in keyof T]?: DeepOmit<T[P], K> }
    : { [P in keyof T as P extends string | number
        ? `${P}` extends K ? never : P
        : never]: DeepOmit<T[P], K> }
  : T;

/** Recursively omit named properties from plain objects and arrays. */
declare function omitDeepLodash<T, const K extends readonly KeyList[]>(
  input: T,
  ...props: K
): DeepOmit<T, Keys<K[number]>>;

export = omitDeepLodash;
