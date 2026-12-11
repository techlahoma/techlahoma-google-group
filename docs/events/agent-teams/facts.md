# Facts for Docs Trivia

- `Tease:` Check the answers behind Docs Trivia.
- `Lede:` Each numbered item supplies one quiz question.
- `Why it matters:` Exact values distinguish similar limits in the documentation.
- `Go deeper:` Open the linked source for each answer.

Five facts from Google's developer docs, each checked against the linked page on 2026-12-11.
Use one fact per question. Use the numbers exactly as written.

1. **Firestore.** The maximum size of a document is 1 MiB (1,048,576 bytes). The maximum size of a single field value is 1 MiB minus 89 bytes (1,048,487 bytes).
   Source: https://firebase.google.com/docs/firestore/quotas#collections_documents_and_fields

2. **Google Docs API.** Indexes are measured in UTF-16 code units, so surrogate pairs consume two indexes. One emoji such as 😄 (GRINNING FACE) takes 2 indexes, not 1.
   Source: https://developers.google.com/workspace/docs/api/concepts/structure

3. **Android.** Android 4.0.3 to 4.0.4 is Ice Cream Sandwich, API level 15. (Android 4.0.1 to 4.0.2 is also Ice Cream Sandwich, but API level 14.)
   Source: https://source.android.com/docs/setup/reference/build-numbers

4. **Maps JavaScript API.** `google.maps.KmlLayer` is unavailable in version 3.66 and later. Version 3.65 is the last version that supports it.
   Source: https://developers.google.com/maps/documentation/javascript/quick-reference

5. **Maps URLs.** A directions link looks like `https://www.google.com/maps/dir/?api=1&...`. The `api=1` parameter is required in every request. You don't need a Google API key to use Maps URLs.
   Source: https://developers.google.com/maps/documentation/urls/get-started
