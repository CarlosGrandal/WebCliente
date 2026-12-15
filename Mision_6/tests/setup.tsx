/* eslint-disable @next/next/no-img-element -- Native image mock for next/image in jsdom. */
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

vi.mock("next/image", () => ({
  default: ({ src, alt, fill, sizes, ...props }: ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    fill?: boolean;
    sizes?: string;
  }) => {
    void fill;
    void sizes;
    return <img src={src} alt={alt} {...props} />;
  },
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.localStorage.clear();
});
