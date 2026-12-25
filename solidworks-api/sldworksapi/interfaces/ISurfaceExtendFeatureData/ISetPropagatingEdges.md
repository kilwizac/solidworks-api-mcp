---
type: method
interface: ISurfaceExtendFeatureData
member: ISetPropagatingEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfaceExtendFeatureData.ISetPropagatingEdges

Sets the propagating edges for this surface-extend feature.

## Signature

```csharp
void ISetPropagatingEdges(System.Int32 Count, ref Edge EdgeArr)
```

## Parameters

- `Count` (System.Int32): Number of propagating edges
- `EdgeArr` (Edge):

  - in-process, unmanaged C++: Pointer to an array extended items (faces and edges) of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfaceExtendFeatureData.GetPropagatingEdgesCount`
- `ISurfaceExtendFeatureData.IGetPropagatingEdges`
- `ISurfaceExtendFeatureData.PropagatingEdges`
