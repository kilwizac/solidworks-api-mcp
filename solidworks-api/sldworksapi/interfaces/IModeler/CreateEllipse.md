---
type: method
interface: IModeler
member: CreateEllipse
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP1
categories: [documents]
---

# IModeler.CreateEllipse

Creates a temporary elliptical curve.

## Signature

```csharp
System.Object CreateEllipse(System.Object Center, System.Double MajorRadius, System.Double MinorRadius, System.Object MajorAxis, System.Object MinorAxis)
```

## Parameters

- `Center` (System.Object): Array of 3 doubles describing the center of the ellipse
- `MajorRadius` (System.Double): Major radius of ellipse
- `MinorRadius` (System.Double): Minor radius of ellipse
- `MajorAxis` (System.Object): Array of 3 doubles describing the major axis of the ellipse
- `MinorAxis` (System.Object): Array of 3 doubles describing the minor axis of the ellipse

## Return Value

Curve

## Availability

SOLIDWORKS 2012 SP01, Revision Number 20.1

## Examples

- [Create Temporary Elliptical Extrusion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Elliptical_Extrusion_Example_VB.htm)
- [Create Temporary Elliptical Extrusion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Elliptical_Extrusion_VBNET.htm)
- [Create Temporary Elliptical Extrusion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Elliptical_Extrusion_CSharp.htm)

## See Also

- `IModeler.CreateArc`
- `IModeler.ICreateArc`
- `IModeler.CreateLine`
- `IModeler.ICreateLine`
- `IModeler.ICreateEllipse`
- `IModeler.CreateExtrudedBody`
