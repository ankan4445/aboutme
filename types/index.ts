import type { ReactNode } from "react";

export type Maybe<T> = T | null | undefined;

/** Expands an intersection type to be readable in IDE tooltips */
export type Prettify<T> = { [K in keyof T]: T[K] } & {};

export type PropsWithClassName<T = object> = T & { className?: string };

export type PropsWithChildren<T = object> = T & { children: ReactNode };

export type AsyncReturnType<T extends (...args: never[]) => Promise<unknown>> =
  Awaited<ReturnType<T>>;
