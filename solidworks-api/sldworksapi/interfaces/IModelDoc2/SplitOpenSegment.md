---
type: method
interface: IModelDoc2
member: SplitOpenSegment
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.SplitOpenSegment

Obsolete. Superseded by ISketchManager::SplitOpenSegment.

## Signature

```csharp
void SplitOpenSegment(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X value of the point that splits the sketch segment in two
- `Y` (System.Double): Y value of the point that splits the sketch segment in two
- `Z` (System.Double): Z value of the point that splits the sketch segment in two

## Remarks

The selected sketch segment must be an open entity; for example, the start and end points cannot be the same.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISketchSegment`
- `IModelDoc2.SplitClosedSegment`
