---
type: method
interface: IVariableFilletFeatureData2
member: GetSetbackVertexDistance
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, geometry]
---

# IVariableFilletFeatureData2.GetSetbackVertexDistance

Gets the setback distance for the specified vertex on this variable fillet feature.

## Signature

```csharp
System.Object GetSetbackVertexDistance(System.Object Vtx, out System.Object EdgeVar)
```

## Parameters

- `Vtx` (System.Object): Vertex for which to get setback distance
- `EdgeVar` (System.Object): Array of edges at the specified vertex (see Remarks)

## Return Value

Array of setback distances at the specified

## Remarks

There is a one-to-one correspondence between the edge array and the setback distance array.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IVariableFilletFeatureData2.IGetSetbackVertexDistance`
- `IVariableFilletFeatureData2.GetSetbackDistanceCount`
- `IVariableFilletFeatureData2.GetSetbackVertices`
- `IVariableFilletFeatureData2.GetSetbackVerticesCount`
- `IVariableFilletFeatureData2.IGetSetbackVertices`
- `IVariableFilletFeatureData2.ISetSetbackVertexDistance`
- `IVariableFilletFeatureData2.ISetSetbackVertices`
- `IVariableFilletFeatureData2.SetSetbackVertexDistance`
- `IVariableFilletFeatureData2.SetSetbackVertices`
