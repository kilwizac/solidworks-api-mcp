---
type: method
interface: IVariableFilletFeatureData2
member: SetSetbackVertexDistance
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, geometry]
---

# IVariableFilletFeatureData2.SetSetbackVertexDistance

Sets the setback distances on fillet edges from the specified fillet corner vertex on this variable fillet feature.

## Signature

```csharp
System.Boolean SetSetbackVertexDistance(System.Object Vtx, System.Object EdgeVar, System.Object DistVar)
```

## Parameters

- `Vtx` (System.Object): Vertex for which to set the setback distance
- `EdgeVar` (System.Object): Array of edges for this vertex
- `DistVar` (System.Object): Array of distances

## Return Value

True if setback distances are set, false if not

## Remarks

There is a one-to-one correspondence between the arrays specified by EdgeVar and DistVar.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IVariableFilletFeatureData2.ISetSetbackVertexDistance`
- `IVariableFilletFeatureData2.SetSetbackVertices`
- `IVariableFilletFeatureData2.ISetSetbackVertices`
- `IVariableFilletFeatureData2.GetSetbackDistanceCount`
- `IVariableFilletFeatureData2.GetSetbackVertexDistance`
- `IVariableFilletFeatureData2.GetSetbackVertices`
- `IVariableFilletFeatureData2.GetSetbackVerticesCount`
- `IVariableFilletFeatureData2.IGetSetbackVertexDistance`
- `IVariableFilletFeatureData2.IGetSetbackVertices`
