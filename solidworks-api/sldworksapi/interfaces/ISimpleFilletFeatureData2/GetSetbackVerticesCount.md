---
type: method
interface: ISimpleFilletFeatureData2
member: GetSetbackVerticesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.GetSetbackVerticesCount

Gets the number of setback vertices for this simple fillet feature.

## Signature

```csharp
System.Int32 GetSetbackVerticesCount()
```

## Return Value

Number of setback vertices

## Remarks

Call this method before calling ISimpleFilletFeatureData2::IGetSetbackVertices to get the size of the array for that method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleFilletFeatureData2.GetSetbackDistanceCount`
- `ISimpleFilletFeatureData2.GetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.GetSetbackVertices`
- `ISimpleFilletFeatureData2.IGetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.IGetSetbackVertices`
- `ISimpleFilletFeatureData2.ISetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.ISetSetbackVertices`
- `ISimpleFilletFeatureData2.SetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.SetSetbackVertices`
