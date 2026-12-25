---
type: property
interface: IFace2
member: Normal
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
readonly: false
---

# IFace2.Normal

Gets the unit normal vector for any planar face.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Object Normal {get; set;}
```

## Return Value

Array of 3 doubles (i,j,k)

## Remarks

If the face is not a planar face, then this property returns 0,0,0.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Normal of Planar Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Normal_of_Planar_Face_Example_VB.htm)
- [Get Normal of Planar Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Normal_of_Planar_Surface_Example_VB.htm)
- [Get Plane or Face for Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Plane_or_Face_for_Sketch_Example_VB.htm)

## See Also

- `IFace2.INormal`
