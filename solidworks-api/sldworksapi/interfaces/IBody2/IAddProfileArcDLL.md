---
type: method
interface: IBody2
member: IAddProfileArcDLL
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IAddProfileArcDLL

Adds a profile arc.

## Signature

```csharp
Curve IAddProfileArcDLL(ref System.Double Center, ref System.Double Axis, System.Double Radius, ref System.Double StartPoint, ref System.Double EndPoint)
```

## Parameters

- `Center` (System.Double): Pointer to an array of 3 doubles (x,y,z)
- `Axis` (System.Double): Pointer to an array of 3 doubles (x,y,z)
- `Radius` (System.Double): Radius of the arc
- `StartPoint` (System.Double): Pointer to an array of 3 doubles (x,y,z)
- `EndPoint` (System.Double): Pointer to an array of 3 doubles (x,y,z)

## Return Value

Pointer to the arc profile curve

## Availability

SOLIDWORKS 2001Plus FCS, Revision 10.0
