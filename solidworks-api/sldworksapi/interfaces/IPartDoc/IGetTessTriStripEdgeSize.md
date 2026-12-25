---
type: method
interface: IPartDoc
member: IGetTessTriStripEdgeSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999 SP2
categories: [core, geometry, parts, ui]
---

# IPartDoc.IGetTessTriStripEdgeSize

Gets the size of the array returned by IPartDoc::GetTessTriStripEdges and IPartDoc::IGetTessTriStripEdges.

## Signature

```csharp
System.Int32 IGetTessTriStripEdgeSize()
```

## Return Value

Size of the array returned by IPartDoc::GetTessTriStripEdges and IPartDoc::IGetTessTriStripEdges

## Remarks

The number is calculated as (3 + FaceCount + StripCount + EdgeCount).

## Availability

SOLIDWORKS 99 SP2, datecode 1999250

## See Also

- `IPartDoc.GetTessNorms`
- `IPartDoc.GetTessTriangleCount`
- `IPartDoc.GetTessTriangles`
- `IPartDoc.GetTessTriStripNorms`
- `IPartDoc.GetTessTriStrips`
- `IPartDoc.GetTessTriStripSize`
- `IPartDoc.IGetTessNorms`
- `IPartDoc.IGetTessTriangles`
- `IPartDoc.IGetTessTriStripNorms`
- `IPartDoc.IGetTessTriStrips`
- `ITessellation`
