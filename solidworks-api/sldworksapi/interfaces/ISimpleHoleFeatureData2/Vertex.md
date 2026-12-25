---
type: property
interface: ISimpleHoleFeatureData2
member: Vertex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# ISimpleHoleFeatureData2.Vertex

Gets or sets the end-condition vertex of this simple hole feature.

## Signature

```csharp
System.Object Vertex {get; set;}
```

## Return Value

End-condition vertex or NULL if the operation fails

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISimpleHoleFeatureData2.IVertex`
- `ISimpleHoleFeatureData2.IFace`
- `ISimpleHoleFeatureData2.Face`
- `ISimpleHoleFeatureData2.SetEndConditionReference`
- `ISimpleHoleFeatureData2.GetEndConditionReference`
- `ISimpleHoleFeatureData2.Type`
