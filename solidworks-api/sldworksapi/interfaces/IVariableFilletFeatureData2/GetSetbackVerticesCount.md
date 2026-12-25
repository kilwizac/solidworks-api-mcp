---
type: method
interface: IVariableFilletFeatureData2
member: GetSetbackVerticesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IVariableFilletFeatureData2.GetSetbackVerticesCount

Gets the number of setback vertices for this variable fillet feature.

## Signature

```csharp
System.Int32 GetSetbackVerticesCount()
```

## Return Value

Number of setback vertices

## Remarks

Call this method before calling IVariableFilletFeatureData2::IGetSetbackVertices.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IVariableFilletFeatureData2.GetSetbackDistanceCount`
- `IVariableFilletFeatureData2.GetSetbackVertexDistance`
- `IVariableFilletFeatureData2.GetSetbackVertices`
- `IVariableFilletFeatureData2.IGetSetbackVertexDistance`
- `IVariableFilletFeatureData2.IGetSetbackVertices`
- `IVariableFilletFeatureData2.ISetSetbackVertexDistance`
- `IVariableFilletFeatureData2.ISetSetbackVertices`
- `IVariableFilletFeatureData2.SetSetbackVertexDistance`
