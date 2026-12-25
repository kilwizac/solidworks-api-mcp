---
type: method
interface: ISimpleFilletFeatureData2
member: IGetSetbackVertices
returns: Vertex
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.IGetSetbackVertices

Gets the setback vertices for this simple fillet feature.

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

Before calling this method, call ISimpleFilletFeatureData2::GetSetbackVerticesCount to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleFilletFeatureData2.GetSetbackDistanceCount`
- `ISimpleFilletFeatureData2.GetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.GetSetbackVertices`
- `ISimpleFilletFeatureData2.IGetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.ISetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.ISetSetbackVertices`
- `ISimpleFilletFeatureData2.SetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.SetSetbackVertices`
