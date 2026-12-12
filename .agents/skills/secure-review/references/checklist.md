# Defensive review checklist

- HTML: all user/AI values rendered as text or escaped for their precise HTML context.
- Web/API: input shape, size, integer ranges, state isolation, expiration, local-only defaults, authentication before any remote exposure.
- Files: basename constraints, unique output, no replacement of earlier files, recovery if one operation fails.
- Network: explicit timeouts, response status validation, no secret logging, authorized endpoints, no automatic paid request.
- Media: distinguish metadata and previews from real media; file existence alone is not playback or integrity verification.
- CI: SHA pinning, minimum token scope, retained checks, no fake status, no merge until real validation.
- Secrets: inspect tracked paths without printing values; do not treat a pattern scan as exhaustive. If a real credential is found, advise rotation and history cleanup only with owner authorization.
- External skills: inspect source, license, version and permissions; never execute arbitrary fetched scripts.
