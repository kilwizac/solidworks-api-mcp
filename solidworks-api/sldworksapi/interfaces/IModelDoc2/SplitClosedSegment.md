---
type: method
interface: IModelDoc2
member: SplitClosedSegment
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SplitClosedSegment

Obsolete. Superseded by ISketchManager::SplitClosedSegment.

## Signature

```csharp
void SplitClosedSegment(System.Double X0, System.Double Y0, System.Double Z0, System.Double X1, System.Double Y1, System.Double Z1)
```

## Parameters

- `X0` (System.Double): X value of first point
- `Y0` (System.Double): Y value of first point
- `Z0` (System.Double): Z value of first point
- `X1` (System.Double): X value of second point
- `Y1` (System.Double): Y value of second point
- `Z1` (System.Double): Z value of second point

## Remarks

The selected sketch segment must be a closed entity (for example, the start and end points must be the same). To split a closed sketch segment (for example, a complete circle) into two pieces, you must specify two points (x1, y1, z1) and (x2, y2, z2).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.SplitOpenSegment`
- `ISketchSegment`
