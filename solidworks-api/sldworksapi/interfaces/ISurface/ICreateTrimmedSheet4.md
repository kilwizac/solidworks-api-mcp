---
type: method
interface: ISurface
member: ICreateTrimmedSheet4
returns: Body
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [documents]
---

# ISurface.ICreateTrimmedSheet4

Obsolete. Superseded by ISurface::CreateTrimmedSheet5.

## Signature

```csharp
Body ICreateTrimmedSheet4(System.Int32 NCurves, ref Curve Curves, System.Boolean PreserveAnalyticCurves)
```

## Parameters

- `NCurves` (System.Int32): Number of curves in the array of curves
- `Curves` (Curve): Array of curves that represent the boundary of the sheet
- `PreserveAnalyticCurves` (System.Boolean): True to preserve analytic curves, false to store all trimming curves as SP-curves

## Return Value

Newly created sheet body

## Remarks

The array of curves represents all of the curves required to add the appropriate trimming loops to the surface. A NULL entry in the array represents the separation between loops.

The curves supplied are assumed to lie on the surface. If the curves are 2D curves, then they should be created using this surface.

If your application is creating a trimmed sheet body from an input periodical surface without trimming curves, then the curve array may be empty.

Before calling this method, trim the curves created by IModeler::ICreateArc and IModeler::ICreateLine by calling ICurve::CreateTrimmedCurve2. Elliptical curves created by IModeler::ICreateEllipse do not need to be trimmed before calling this method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISurface.CreateTrimmedSheet4`
