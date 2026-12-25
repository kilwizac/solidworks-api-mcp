---
type: property
interface: ISimpleHoleFeatureData2
member: AutoSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
readonly: false
---

# ISimpleHoleFeatureData2.AutoSelect

Gets or sets whether to automatically select all or only specific bodies for the simple hole feature to affect in a multibody body.

## Signature

```csharp
System.Boolean AutoSelect {get; set;}
```

## Return Value

True to automatically select all bodies, false to select specific bodies for ISimpleHoleFeatureData2::FeatureScopeBodies or ISimpleHoleFeatureData2::IGetFeatureScopeBodies

## Remarks

Th property is only available when ISimpleHoleFeatureData2::FeatureScope is true.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleHoleFeatureData2.GetFeatureScopeBodiesCount`
- `ISimpleHoleFeatureData2.IGetFeatureScopeBodies`
