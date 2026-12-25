---
type: method
interface: IModeler
member: CreateArc
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IModeler.CreateArc

Creates an arc.

## Signature

```csharp
System.Object CreateArc(System.Object Center, System.Object Axis, System.Double Radius, System.Object StartPoint, System.Object EndPoint)
```

## Parameters

- `Center` (System.Object): Array containing 3 doubles for location of the center of the arc (x,y,z)
- `Axis` (System.Object): Array containing 3 doubles (x,y,z)
- `Radius` (System.Double): Arc radius
- `StartPoint` (System.Object): Array of 3 doubles (x,y,z)
- `EndPoint` (System.Object): Array of 3 doubles (x,y,z)

## Return Value

Curve

## Remarks

If your application uses ISurface::CreateTrimmedSheet4 or ISurface::ICreateTrimmedSheet4, then your application must also use ICurve::CreateTrimmedCurve2 for the curves created by IModeler::CreateArc or IModeler::ICreateArc and IModeler::CreateLine or IModeler::ICreateLine.

## Examples

- [Create Temporary Extruded Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Extruded_Body_Example_CSharp.htm)
- [Create Temporary Extruded Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Extruded_Body_Example_VBNET.htm)
- [Create Temporary Extruded Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Extruded_Body_Example_VB.htm)

## See Also

- `IBody2.AddProfileArc`
- `IBody2.IAddProfileArc`
- `IModeler.CreateEllipse`
- `IModeler.ICreateEllipse`
