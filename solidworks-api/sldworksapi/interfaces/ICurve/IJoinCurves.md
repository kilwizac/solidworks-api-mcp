---
type: method
interface: ICurve
member: IJoinCurves
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# ICurve.IJoinCurves

Joins the specified curves.

## Signature

```csharp
Curve IJoinCurves(System.Int32 NCurves, ref Curve Curves)
```

## Parameters

- `NCurves` (System.Int32): Number of curves to join
- `Curves` (Curve):

  - in-process, unmanaged C++: Pointer to an array of curves to join

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

Newly created joined curve

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ICurve.JoinCurves`
