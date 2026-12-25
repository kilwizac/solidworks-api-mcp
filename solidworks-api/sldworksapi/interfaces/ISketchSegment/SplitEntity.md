---
type: method
interface: ISketchSegment
member: SplitEntity
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchSegment.SplitEntity

Splits the selected sketch entity at the specified point.

## Signature

```csharp
void SplitEntity(System.Double X, System.Double Y, System.Double Z, System.Double ClosedX, System.Double ClosedY, System.Double ClosedZ)
```

## Parameters

- `X` (System.Double): x coordinate where to split the selected entity
- `Y` (System.Double): y coordinate where to split the selected entity
- `Z` (System.Double): z coordinate where to split the selected entity
- `ClosedX` (System.Double): x coordinate where to close the split entity
- `ClosedY` (System.Double): y coordinate where to close the split entity
- `ClosedZ` (System.Double): z coordinate where to close the split entity

## Availability

SOLIDWORKS 2007 FCS, Revision Number 17.0
