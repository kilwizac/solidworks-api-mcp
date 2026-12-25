---
type: method
interface: IBody2
member: IAddProfileArc
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IAddProfileArc

Creates an arc profile curve and returns a pointer to that curve.

## Signature

```csharp
Curve IAddProfileArc(System.Object Center, System.Object Axis, System.Double Radius, System.Object StartPoint, System.Object EndPoint)
```

## Parameters

- `Center` (System.Object): Array of 3 doubles (x,y,z)
- `Axis` (System.Object): Array of 3 doubles (x,y,z)
- `Radius` (System.Double): Arc radius
- `StartPoint` (System.Object): Array of 3 doubles (x,y,z)
- `EndPoint` (System.Object): Array of 3 doubles (x,y,z)

## Return Value

ICurve

## Remarks

This method always creates a full circle.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Imported Surface Body from Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Surface_Body_from_Sketch_Example_CSharp.htm)

## See Also

- `IBody2.AddProfileArc`
