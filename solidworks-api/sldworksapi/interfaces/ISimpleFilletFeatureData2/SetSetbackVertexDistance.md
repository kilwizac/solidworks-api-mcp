---
type: method
interface: ISimpleFilletFeatureData2
member: SetSetbackVertexDistance
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.SetSetbackVertexDistance

Sets the setback distances on fillet edges from the specified fillet corner vertex on this simple fillet feature.

## Signature

```csharp
System.Boolean SetSetbackVertexDistance(System.Object Vtx, System.Object EdgeVar, System.Object DistVar)
```

## Parameters

- `Vtx` (System.Object): Vertex for which to set setback distance
- `EdgeVar` (System.Object): Array of edges for this vertex
- `DistVar` (System.Object): Array of distances

## Return Value

True if the setback distances are set, false if not

## Remarks

There is a one-to-one correspondence between the members of the EdgeVar and DistVar arrays.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleFilletFeatureData2.GetSetbackDistanceCount`
- `ISimpleFilletFeatureData2.GetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.GetSetbackVertices`
- `ISimpleFilletFeatureData2.GetSetbackVerticesCount`
- `ISimpleFilletFeatureData2.IGetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.IGetSetbackVertices`
- `ISimpleFilletFeatureData2.SetSetbackVertices`
