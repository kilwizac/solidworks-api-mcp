---
type: property
interface: IMoveCopyBodyFeatureData
member: TransformType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# IMoveCopyBodyFeatureData.TransformType

Gets or sets whether to move or rotate the selected bodies.

## Signature

```csharp
System.Int32 TransformType {get; set;}
```

## Return Value

Move or rotate the selected bodies as defined in swMoveCopyBodyFeatureTransformType_e

## Remarks

Use this property to get or set the transform type before setting any of these properties:
- IMoveCopyBodyFeatureData::TransformX
- IMoveCopyBodyFeatureData::TransformY
- IMoveCopyBodyFeatureData::TransformZ

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Copy and Rotate Body Using Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Rotate_Body_using_Edge_Example_VB.htm)
- [Modify Move/Copy Body Using Vertex (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_CSharp.htm)
- [Modify Move/Copy Body Using Vertex (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_VBNET.htm)
- [Modify Move/Copy Body Using Vertex (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_using_Vertex_Example_VB.htm)
