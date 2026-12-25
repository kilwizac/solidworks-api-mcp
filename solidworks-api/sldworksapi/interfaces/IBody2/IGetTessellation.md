---
type: method
interface: IBody2
member: IGetTessellation
returns: Tessellation
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IGetTessellation

Gets the ITessellation object.

## Signature

```csharp
Tessellation IGetTessellation(System.Int32 NumOfFaces, ref Face2 FaceList)
```

## Parameters

- `NumOfFaces` (System.Int32): Number of faces to tessellate
- `FaceList` (Face2): Array of faces to tessellate; if this is NULL, then SOLIDWORKS will tessellate the body

## Return Value

Pointer to the ITessellation object

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Tessellate a Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Tessellate_a_Body_Example_CSharp.htm)

## See Also

- `IBody2.GetTessellation`
