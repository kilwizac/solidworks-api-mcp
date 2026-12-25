---
type: method
interface: ISimpleFilletFeatureData2
member: SetSetbackVertices
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.SetSetbackVertices

Sets the setback vertices for this simple fillet feature.

## Signature

```csharp
System.Boolean SetSetbackVertices(System.Object VertVar)
```

## Parameters

- `VertVar` (System.Object): Array of setback vertices

## Return Value

True if setback vertices are set, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleFilletFeatureData2.GetSetbackDistanceCount`
- `ISimpleFilletFeatureData2.GetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.GetSetbackVertices`
- `ISimpleFilletFeatureData2.GetSetbackVerticesCount`
- `ISimpleFilletFeatureData2.IGetSetbackVertexDistance`
- `ISimpleFilletFeatureData2.IGetSetbackVertices`
- `ISimpleFilletFeatureData2.SetSetbackVertexDistance`
