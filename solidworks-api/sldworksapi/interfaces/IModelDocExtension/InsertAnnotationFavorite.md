---
type: method
interface: IModelDocExtension
member: InsertAnnotationFavorite
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.InsertAnnotationFavorite

Inserts annotations from the specified favorite file at the specified location.

## Signature

```csharp
Annotation InsertAnnotationFavorite(System.String BstrFileName, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `BstrFileName` (System.String): Path and filename of favorites file
- `X` (System.Double): x coordinate where to insert the annotations
- `Y` (System.Double): y coordinate where to insert the annotations
- `Z` (System.Double): z coordinate where to insert the annotations

## Return Value

Annotation

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
