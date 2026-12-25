---
type: method
interface: IBody2
member: ICreateRuledSurface
returns: Surface
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.ICreateRuledSurface

Creates a ruled surface from the specified curves and apex point.

## Signature

```csharp
Surface ICreateRuledSurface(Curve Curve1, Curve Curve2, ref System.Double ApexPoint)
```

## Parameters

- `Curve1` (Curve): Pointer to first curve
- `Curve2` (Curve): Pointer to second curve
- `ApexPoint` (System.Double): Array of 3 doubles (x, y, z) being the apex point

## Return Value

Pointer to ruled surface

## Remarks

Any existing object created by this method is destroyed if you call this method again.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
