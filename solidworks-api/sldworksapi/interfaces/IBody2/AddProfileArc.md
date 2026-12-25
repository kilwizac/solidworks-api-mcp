---
type: method
interface: IBody2
member: AddProfileArc
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.AddProfileArc

Creates an arc profile curve and returns a pointer to that curve.

## Signature

```csharp
System.Object AddProfileArc(System.Object Center, System.Object Axis, System.Double Radius, System.Object StartPoint, System.Object EndPoint)
```

## Parameters

- `Center` (System.Object): Array of 3 doubles (x,y,z)
- `Axis` (System.Object): Array of 3 doubles (x,y,z)
- `Radius` (System.Double): Arc radius
- `StartPoint` (System.Object): Array of 3 doubles (x,y,z)
- `EndPoint` (System.Object): Array of 3 doubles (x,y,z)

## Return Value

Object for the curve

## Remarks

This method always creates a full circle.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.IAddProfileArc`
