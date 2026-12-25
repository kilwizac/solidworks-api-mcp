---
type: enum
name: swVersionCompatibilityResult_e
docset: swconst
member_count: 4
categories: [constants]
---

# swVersionCompatibilityResult_e

Results for file version compatibility checks.

## Values

| Member | Value | Description |
|---|---|---|
| `swVersionCompatibilityResult_Completed` | 0 | Success. No incompatibility found. |
| `swVersionCompatibilityResult_FailFileNotResolved` | 2 | Failure. The file could not be resolved. |
| `swVersionCompatibilityResult_FailInvalidVersion` | 3 | Failure. The requested version is not valid for compatibility checks. (See swSaveToVersion_e) |
| `swVersionCompatibilityResult_FailUnknown` | 1 | Failure. The file contains features incompatible with the specified version, or could not be checked. |
