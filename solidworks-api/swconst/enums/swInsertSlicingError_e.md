---
type: enum
name: swInsertSlicingError_e
description: Error codes for slicing insertion. Bitmask.
member_count: 9
docset: swconst
categories:
  - constants
used_by: []
---

# swInsertSlicingError_e

Error codes for slicing insertion. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swInsertSlicingError_EntitiesCannotFormPlane` | 16 | Point and provided line overlap |
| `swInsertSlicingError_GenericError` | 1 | Slicing inserted successfully |
| `swInsertSlicingError_InvalidNumberOfPlanes` | 128 | Number of planes must be <= 100 |
| `swInsertSlicingError_InvalidSlicesToGenerateOption` | 4 | Slicing method specified in ISlicingData::SlicesToGenerate is not valid |
| `swInsertSlicingError_InvalidSlicingData` | 64 | Null or invalid slicing data |
| `swInsertSlicingError_InvalidSlicingPlaneEntities` | 8 | None or invalid type of entities specified |
| `swInsertSlicingError_InvalidTotalAngle` | 2 | ( ISlicingData::NumberOfPlanes * ISlicingData::Offset ) is invalid |
| `swInsertSlicingError_NoBodiesInsideBox` | 32 | No bodies are inside the bounding box |
| `swInsertSlicingError_NoError` | 0 | Slicing inserted successfully |