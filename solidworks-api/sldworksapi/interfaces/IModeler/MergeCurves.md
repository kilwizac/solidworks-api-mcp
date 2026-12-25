---
type: method
interface: IModeler
member: MergeCurves
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IModeler.MergeCurves

Merges multiple curves into one curve.

## Signature

```csharp
Curve MergeCurves(System.Object CurveVar)
```

## Parameters

- `CurveVar` (System.Object): Array of curves to merge

## Return Value

Newly created merged curve or Nothing if merge fails

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IModeler.IMergeCurves`
