# Routes

Framework: Next.js 16 App Router.

| URL | Entry | Layout | Summary |
| --- | --- | --- | --- |
| `/` | `src/app/page.tsx` | `src/app/layout.tsx` | Single-page animated engineering portfolio |

```tsx
import { Portfolio } from "@/components/Portfolio";

export default function HomePage() {
  return <Portfolio />;
}
```

No router configuration or additional public routes exist.
