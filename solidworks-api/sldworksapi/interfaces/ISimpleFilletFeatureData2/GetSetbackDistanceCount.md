---
type: method
interface: ISimpleFilletFeatureData2
member: GetSetbackDistanceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.GetSetbackDistanceCount

Gets the number of setback distances for the specified vertex on this simple fillet feature.

## Signature

```csharp
System.Int32 GetSetbackDistanceCount(Vertex Vtx)
```

## Parameters

- `Vtx` (Vertex): Vertex

## Return Value

Number of setback distances and number of edges

## Remarks

Because there is a one-to-one correspondence between the edges and distances, the Count argument also represents the number of edges at the specified vertex.

Call this method before calling ISimpleFilletFeatureData2::IGetSetbackVertexDistance to get the number setback distances and number of edges for the vertex.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleFilletFeatureData2.GetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.GetSetbackVertices`
- `ISimpleFilletFeatureData2.GetSetbackVerticesCount`
- `ISimpleFilletFeatureData2.IGetSetbackVertices`
- `ISimpleFilletFeatureData2.ISetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.ISetSetbackVertices`
- `ISimpleFilletFeatureData2.SetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.SetSetbackVertices`
