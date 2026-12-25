---
type: method
interface: ISimpleFilletFeatureData2
member: GetSetbackVertexDistance
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.GetSetbackVertexDistance

Gets the setback distance for the specified vertex on this simple fillet feature.

## Signature

```csharp
System.Object GetSetbackVertexDistance(System.Object Vtx, out System.Object EdgeVar)
```

## Parameters

- `Vtx` (System.Object): Vertex for which to get setback distance
- `EdgeVar` (System.Object): Array of edges at the specified vertex (see Remarks)

## Return Value

Array of setback distances at the specified vertex

## Remarks

There is a one-to-one correspondence between the members of the EdgeVar array and the members of the returned setback distance array.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleFilletFeatureData2.GetSetbackDistanceCount`
- `ISimpleFilletFeatureData2.GetSetbackVertices`
- `ISimpleFilletFeatureData2.GetSetbackVerticesCount`
- `ISimpleFilletFeatureData2.IGetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.IGetSetbackVertices`
- `ISimpleFilletFeatureData2.ISetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.ISetSetbackVertices`
- `ISimpleFilletFeatureData2.SetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.SetSetbackVertices`
