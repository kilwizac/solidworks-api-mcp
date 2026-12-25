---
type: method
interface: IMoveCopyBodyFeatureData
member: GetBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IMoveCopyBodyFeatureData.GetBodiesCount

Gets the number of bodies to move or rotate and copy.

## Signature

```csharp
System.Int32 GetBodiesCount()
```

## Return Value

Number of bodies to move or rotate and copy

## Remarks

Call this method before calling IMoveCopyBodyFeatureData::IGetBodies.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Modify Move/Copy Body Using Vertex (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_CSharp.htm)
- [Modify Move/Copy Body Using Vertex (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_Using_Vertex_Example_VBNET.htm)
- [Modify Move/Copy Body Using Vertex (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_using_Vertex_Example_VB.htm)

## See Also

- `IMoveCopyBodyFeatureData.Bodies`
- `IMoveCopyBodyFeatureData.ISetBodies`
