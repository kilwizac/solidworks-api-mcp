---
type: method
interface: IView
member: ImportAnnotations
returns: void
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [dimensions, drawings, file-io, ui]
---

# IView.ImportAnnotations

Imports the specified annotations into this drawing view.

## Signature

```csharp
void ImportAnnotations(System.Boolean IncludeDesignAnnotations, System.Boolean IncludeCosmeticThreads, System.Boolean IncludeDimXpertAnnotations, System.Boolean IncludeHiddenFeatureItems, System.Boolean Include3DViewAnnotations)
```

## Parameters

- `IncludeDesignAnnotations` (System.Boolean): True to import design annotations, false to not
- `IncludeCosmeticThreads` (System.Boolean): True to import cosmetic threads, false to not
- `IncludeDimXpertAnnotations` (System.Boolean): True to import DimXpert annotations, false to not
- `IncludeHiddenFeatureItems` (System.Boolean): True to import hidden feature items, false to not
- `Include3DViewAnnotations` (System.Boolean): True to import 3D view annotations, false to not

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33
