---
type: method
interface: IVariableFilletFeatureData2
member: SetSetbackVertices
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IVariableFilletFeatureData2.SetSetbackVertices

Sets the setback vertices for this variable fillet feature.

## Signature

```csharp
System.Boolean SetSetbackVertices(System.Object VertVar)
```

## Parameters

- `VertVar` (System.Object): Array of vertices

## Return Value

True if setback vertices are set, false if not

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IVariableFilletFeatureData2.ISetSetbackVertices`
- `IVariableFilletFeatureData2.SetSetbackVertexDistance`
- `IVariableFilletFeatureData2.ISetSetbackVertexDistance`
- `IVariableFilletFeatureData2.GetSetbackDistanceCount`
- `IVariableFilletFeatureData2.GetSetbackVertexDistance`
- `IVariableFilletFeatureData2.GetSetbackVertices`
- `IVariableFilletFeatureData2.GetSetbackVerticesCount`
- `IVariableFilletFeatureData2.IGetSetbackVertexDistance`
- `IVariableFilletFeatureData2.IGetSetbackVertices`
