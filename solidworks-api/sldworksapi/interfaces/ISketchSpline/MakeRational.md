---
type: method
interface: ISketchSpline
member: MakeRational
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [sketches]
---

# ISketchSpline.MakeRational

Sets whether this spline is rational or non-rational.

## Signature

```csharp
System.Boolean MakeRational(System.Boolean Val)
```

## Parameters

- `Val` (System.Boolean): True to make rational, false to make non-rational

## Return Value

True if successfully set, false if not

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## See Also

- `ISketchSpline.IsRationalCurve`
