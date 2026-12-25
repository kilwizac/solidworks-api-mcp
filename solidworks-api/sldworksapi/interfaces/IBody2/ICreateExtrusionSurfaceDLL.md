---
type: method
interface: IBody2
member: ICreateExtrusionSurfaceDLL
returns: Surface
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.ICreateExtrusionSurfaceDLL

Creates an extruded surface.

## Signature

```csharp
Surface ICreateExtrusionSurfaceDLL(Curve ProfileCurve, ref System.Double AxisDirection)
```

## Parameters

- `ProfileCurve` (Curve): Pointer to the profile curve
- `AxisDirection` (System.Double): Array of 3 doubles (x,y,z)

## Return Value

Pointer to the new surface of extrusion (tabulated cylinder)

## Remarks

Any existing object created by this method is destroyed if you call this method again.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
