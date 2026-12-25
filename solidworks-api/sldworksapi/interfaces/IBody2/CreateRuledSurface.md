---
type: method
interface: IBody2
member: CreateRuledSurface
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.CreateRuledSurface

Creates a ruled surface from the specified curves and apex point.

## Signature

```csharp
System.Object CreateRuledSurface(System.Object Curve1, System.Object Curve2, System.Object ApexPoint)
```

## Parameters

- `Curve1` (System.Object): First curve
- `Curve2` (System.Object): Second curve
- `ApexPoint` (System.Object): Array of 3 doubles (x, y, z), the apex point

## Return Value

Pointer to ruled surface

## Remarks

Any existing object created by this method is destroyed if you call this method again.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.ICreateRuledSurface`
