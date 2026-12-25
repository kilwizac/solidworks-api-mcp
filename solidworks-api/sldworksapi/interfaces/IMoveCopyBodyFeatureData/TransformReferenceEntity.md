---
type: property
interface: IMoveCopyBodyFeatureData
member: TransformReferenceEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# IMoveCopyBodyFeatureData.TransformReferenceEntity

Gets or sets the entity to reference when moving or rotating the selected bodies.

## Signature

```csharp
System.Object TransformReferenceEntity {get; set;}
```

## Return Value

Pointer to one of these entities:
- Coordinate system
- Edge
- Sketch point
- Vertex

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Copy and Rotate Body Using Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Rotate_Body_using_Edge_Example_VB.htm)
- [Modify Move/Copy Body Using Vertex (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_CSharp.htm)
- [Modify Move/Copy Body Using Vertex (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_VBNET.htm)
- [Modify Move/Copy Body Using Vertex (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_using_Vertex_Example_VB.htm)
