---
name: valid-basic
description: Formats ISO 8601 dates into human-readable strings. Use when the user asks to display, convert or pretty-print dates.
---

# Date formatting

1. Parse the input as an ISO 8601 date.
2. Format it in the user's requested style, defaulting to `D MMMM YYYY`.
3. If the input cannot be parsed, say so and show the expected format.
