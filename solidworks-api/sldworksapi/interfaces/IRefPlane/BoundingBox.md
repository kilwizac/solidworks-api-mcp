---
type: property
interface: IRefPlane
member: BoundingBox
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: true
---

# IRefPlane.BoundingBox

Gets the bounding box of the reference plane, the top-left and bottom-right points.

## Signature

```csharp
System.Object BoundingBox {get;}
```

## Return Value

Array containing bounding box, always two (2) IMathpoint objects

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Coordinates of the Plane's Bounding Box (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Coordinates_of_the_Plane's_Bounding_Box_Example_CSharp.htm)
- [Get Coordinates of the Plane's Bounding Box (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Coordinates_of_the_Plane's_Bounding_Box_Example_VBNET.htm)
- [Get Coordinates of the Plane's Bounding Box (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Coordinates_of_the_Plane's_Bounding_Box_Example_VB.htm)

## See Also

- `IRefPlane.IGetBoundingBox`
