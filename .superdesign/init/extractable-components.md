# Extractable components

## Nav

- Source: `src/components/layout/nav.tsx`
- Category: layout
- Description: Fixed global brand navigation with desktop and mobile variants.
- Extractable props: `activeItem`, `menuOpen`.
- Hardcoded: AUREN wordmark, IA navigation labels, language switch geometry.

## Footer

- Source: `src/components/layout/footer.tsx`
- Category: layout
- Description: Minimal conceptual-service footer.
- Extractable props: none.
- Hardcoded: simulation status copy and dot.

## Button

- Source: `src/components/ui/button.tsx`
- Category: basic
- Description: Small, uppercase engineering-service action button.
- Extractable props: `variant`, `disabled`.
- Hardcoded: typography, border, focus treatment.

## ConceptBadge

- Source: `src/components/sections/concept-badge.tsx`
- Category: basic
- Description: Disclosure marker for conceptual or simulated states.
- Extractable props: `variant`.
- Hardcoded: dot, uppercase type, token colors.

## AIRouter

- Source: `src/components/ai/AIRouter.tsx`
- Category: basic
- Description: Natural-language routing field with explicit user confirmation.
- Extractable props: intent state and chosen route only.
- Hardcoded: no chat-bubble presentation and no unconfirmed navigation.
