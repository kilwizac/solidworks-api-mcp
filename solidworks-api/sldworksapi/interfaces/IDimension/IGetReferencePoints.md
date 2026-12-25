---
type: method
interface: IDimension
member: IGetReferencePoints
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, documents]
---

# IDimension.IGetReferencePoints

Gets the reference points for this dimension.

## Signature

```csharp
MathPoint IGetReferencePoints(System.Int32 PointsCount)
```

## Parameters

- `PointsCount` (System.Int32): Number of reference points for this dimension

## Return Value

- in-process, unmanaged C++: Pointer to the IMathPoint object

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IDimension::IGetReferencePointsCount before calling this method to determine the size of the array.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDimension.ISetReferencePoints`
- `IDimension.ReferencePoints`
