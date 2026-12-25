---
type: property
interface: IMoveCopyBodyFeatureData
member: TransformX
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# IMoveCopyBodyFeatureData.TransformX

Gets or sets the x coordinate for either moving or rotating the selected bodies.

## Signature

```csharp
System.Double TransformX {get; set;}
```

## Return Value

x coordinate in meters for moving or radians for rotating

## Remarks

Use IMoveCopyBodyFeatureData::TransformType to get or set the transform type before setting this property.

IMoveCopyBodyFeatureData::TransformReferenceEntity must be:
- Nothing or null if moving the selected bodies.
  - or -
- a vertex if rotating the selected bodies.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Copy and Rotate Body Using Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Rotate_Body_using_Edge_Example_VB.htm)
- [Move and Copy Body By Setting Transforms (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_by_Setting_Transforms_Example_VB.htm)
- [Modify Move/Copy Body Using Vertex (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_CSharp.htm)
- [Modify Move/Copy Body Using Vertex (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_VBNET.htm)
- [Modify Move/Copy Body Using Vertex (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_using_Vertex_Example_VB.htm)

## See Also

- `IMoveCopyBodyFeatureData.TransformY`
- `IMoveCopyBodyFeatureData.TransformZ`
