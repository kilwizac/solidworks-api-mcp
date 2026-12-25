---
type: property
interface: ISimpleHoleFeatureData2
member: IFace
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# ISimpleHoleFeatureData2.IFace

Gets or sets the end-condition face of this simple hole feature.

## Signature

```csharp
Face2 IFace {get; set;}
```

## Return Value

End condition face or NULL if the operation fails

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISimpleHoleFeatureData2.Face`
- `ISimpleHoleFeatureData2.IVertex`
- `ISimpleHoleFeatureData2.Vertex`
- `ISimpleHoleFeatureData2.GetEndConditionReference`
- `ISimpleHoleFeatureData2.SetEndConditionReference`
- `ISimpleHoleFeatureData2.Type`
