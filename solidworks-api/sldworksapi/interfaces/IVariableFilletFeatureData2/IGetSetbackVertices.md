---
type: method
interface: IVariableFilletFeatureData2
member: IGetSetbackVertices
returns: Vertex
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IVariableFilletFeatureData2.IGetSetbackVertices

Gets the setback vertices for this variable fillet feature.

## Signature

```csharp
Vertex IGetSetbackVertices(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of setback vertices

## Return Value

- in-process, unmanaged C++: Pointer to an array of setback vertices

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IVariableFilletFeatureData2::GetSetbackVerticesCount.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IVariableFilletFeatureData2.GetSetbackVertices`
- `IVariableFilletFeatureData2.GetSetbackDistanceCount`
- `IVariableFilletFeatureData2.GetSetbackVertexDistance`
- `IVariableFilletFeatureData2.IGetSetbackVertexDistance`
- `IVariableFilletFeatureData2.ISetSetbackVertexDistance`
- `IVariableFilletFeatureData2.ISetSetbackVertices`
- `IVariableFilletFeatureData2.SetSetbackVertexDistance`
- `IVariableFilletFeatureData2.SetSetbackVertices`
