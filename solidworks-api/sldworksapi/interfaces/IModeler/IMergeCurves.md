---
type: method
interface: IModeler
member: IMergeCurves
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IModeler.IMergeCurves

Merges multiple curves into one curve.

## Signature

```csharp
Curve IMergeCurves(System.Int32 CurveCount, ref Curve CurveArr)
```

## Parameters

- `CurveCount` (System.Int32): Number of curves to merge
- `CurveArr` (Curve): Array of curves to merge

## Return Value

Newly created merged curve or NULL if merge fails

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IModeler.MergeCurves`
