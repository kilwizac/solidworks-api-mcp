---
type: method
interface: IVariableFilletFeatureData2
member: ISetSetbackVertices
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IVariableFilletFeatureData2.ISetSetbackVertices

Sets the setback vertices for this variable fillet feature.

## Signature

```csharp
System.Boolean ISetSetbackVertices(System.Int32 Count, ref Vertex VertArr)
```

## Parameters

- `Count` (System.Int32): Number of vertices
- `VertArr` (Vertex):

  - in-process, unmanaged C++: Pointer to an array of setback vertices

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

True if all edges of vertex are filleted, false if not

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IVariableFilletFeatureData2.SetSetbackVertices`
- `IVariableFilletFeatureData2.SetSetbackVertexDistance`
- `IVariableFilletFeatureData2.ISetSetbackVertexDistance`
- `IVariableFilletFeatureData2.IGetSetbackVertices`
- `IVariableFilletFeatureData2.IGetSetbackVertexDistance`
- `IVariableFilletFeatureData2.GetSetbackVerticesCount`
- `IVariableFilletFeatureData2.GetSetbackVertices`
- `IVariableFilletFeatureData2.GetSetbackVertexDistance`
- `IVariableFilletFeatureData2.GetSetbackDistanceCount`
