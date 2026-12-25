---
type: method
interface: ISimpleFilletFeatureData2
member: ISetSetbackVertices
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.ISetSetbackVertices

Sets the setback vertices for this simple fillet feature.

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

True if all edges of the vertex are filleted, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleFilletFeatureData2.GetSetbackDistanceCount`
- `ISimpleFilletFeatureData2.GetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.GetSetbackVertices`
- `ISimpleFilletFeatureData2.GetSetbackVerticesCount`
- `ISimpleFilletFeatureData2.IGetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.SetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.SetSetbackVertices`
