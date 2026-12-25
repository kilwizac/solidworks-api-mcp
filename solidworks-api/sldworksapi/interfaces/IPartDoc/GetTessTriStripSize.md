---
type: method
interface: IPartDoc
member: GetTessTriStripSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc.GetTessTriStripSize

Gets the size of the array floats required to contain the data returned when calling IPartDoc::GetTessTriStrips and IPartDoc::IGetTessTriStrips.

## Signature

```csharp
System.Int32 GetTessTriStripSize()
```

## Return Value

Array of floats returned by IPartDoc::GetTessTriStrips and IPartDoc::IGetTessTriStrips

## Remarks

The number is calculated as (3 + FaceCount + StripCount + 3 * VertexCount).

## See Also

- `IPartDoc.GetTessNorms`
- `IPartDoc.GetTessTriangleCount`
- `IPartDoc.GetTessTriangles`
- `IPartDoc.GetTessTriStripEdges`
- `IPartDoc.GetTessTriStripNorms`
- `IPartDoc.IGetTessNorms`
- `IPartDoc.IGetTessTriangles`
- `IPartDoc.IGetTessTriStripEdges`
- `IPartDoc.IGetTessTriStripEdgeSize`
- `IPartDoc.IGetTessTriStripNorms`
- `ITessellation`
- `IPartDoc.GetTessTriStripTextures`
