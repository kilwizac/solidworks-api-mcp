---
type: method
interface: IBody2
member: ICreateRevolutionSurfaceDLL
returns: Surface
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.ICreateRevolutionSurfaceDLL

Creates a surface of revolution for this body.

## Signature

```csharp
Surface ICreateRevolutionSurfaceDLL(Curve ProfileCurve, ref System.Double AxisPoint, ref System.Double AxisDirection, ref System.Double ProfileEndPtParams)
```

## Parameters

- `ProfileCurve` (Curve): Pointer to a profile curve object
- `AxisPoint` (System.Double): Array of 3 doubles (x,y,z)
- `AxisDirection` (System.Double): Array of 3 doubles (x,y,z)
- `ProfileEndPtParams` (System.Double): Array of 2 doubles (uStart,uEnd)

## Return Value

Pointer to a new surface of revolution

## Remarks

Any existing object created by this method is destroyed if you call this method again.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
