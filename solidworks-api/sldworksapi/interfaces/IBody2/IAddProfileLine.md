---
type: method
interface: IBody2
member: IAddProfileLine
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IAddProfileLine

Creates a line profile curve and returns a pointer to that curve.

## Signature

```csharp
Curve IAddProfileLine(System.Object RootPoint, System.Object Direction)
```

## Parameters

- `RootPoint` (System.Object): Array of 3 doubles (x,y,z)
- `Direction` (System.Object): Array of 3 doubles (x,y,z)

## Return Value

Line profile, ICurve

## Remarks

You can use this method with IBody2::ICreateRevolutionSurface to generate a cylindrical surface of revolution or with IBody2::ICreateExtrusionSurface to generate a tabulated cylinder.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Imported Surface Body from Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Surface_Body_from_Sketch_Example_CSharp.htm)

## See Also

- `IBody2.AddProfileLine`
