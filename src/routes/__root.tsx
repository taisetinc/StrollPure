import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "StrollPure — Clean Journey. Happy Baby." },
      { name: "description", content: "The stroller with a perfectly-sized pocket for sanitation essentials. Designed for traveling families who never compromise on hygiene." },
      { name: "og:title", content: "StrollPure — Clean Journey. Happy Baby." },
      { name: "og:description", content: "The stroller with a perfectly-sized pocket for sanitation essentials." },
      { name: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    ],
  }),
  notFoundComponent: () => (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6">
      <h1 className="font-serif text-6xl font-bold text-forest-teal">404</h1>
      <p className="text-warm-gray">Page not found. Let's get you back on track.</p>
      <a href="/" className="rounded-full bg-sage-green px-6 py-3 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:bg-forest-teal">
        Home
      </a>
    </div>
  ),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
