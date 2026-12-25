---
type: property
interface: IMoveCopyBodyFeatureData
member: TranslateToVertex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# IMoveCopyBodyFeatureData.TranslateToVertex

Gets or sets the entity to which to move the selected bodies.

## Signature

```csharp
System.Object TranslateToVertex {get; set;}
```

## Return Value

Coordinate system, sketch point, or vertex to which to move the selected bodies

## Remarks

A coordinate system, sketch point, or vertex must be selected from which to move the selected bodies.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Modify Move/Copy Body Using Vertex (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_CSharp.htm)
- [Modify Move/Copy Body Using Vertex (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_VBNET.htm)
- [Modify Move/Copy Body Using Vertex (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_using_Vertex_Example_VB.htm)
