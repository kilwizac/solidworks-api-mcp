---
type: method
interface: IDimension
member: ISetReferencePoints
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
---

# IDimension.ISetReferencePoints

Sets the reference points for this dimension.

## Signature

```csharp
void ISetReferencePoints(System.Int32 PointsCount, ref MathPoint RefPoints)
```

## Parameters

- `PointsCount` (System.Int32): Number of reference points for this dimension
- `RefPoints` (MathPoint): Pointer to the IMathPoint object

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDimension.IGetReferencePoints`
- `IDimension.ReferencePoints`
- `IDimension.GetReferencePointsCount`
