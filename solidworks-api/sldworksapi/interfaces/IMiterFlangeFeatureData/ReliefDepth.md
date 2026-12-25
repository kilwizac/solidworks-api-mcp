---
type: property
interface: IMiterFlangeFeatureData
member: ReliefDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
readonly: false
---

# IMiterFlangeFeatureData.ReliefDepth

Gets or sets the relief depth for this miter flange.

## Signature

```csharp
System.Double ReliefDepth {get; set;}
```

## Return Value

Relief depth of this miter flange

## Remarks

SOLIDWORKS uses this property with IMiterFlangeFeatureData::ReliefWidth only if IMiterMiterFlangeFeatureData::UseReliefRatio is false. If IMiterMiterFlangeFeatureData::UseReliefRatio is True, then SOLIDWORKS uses IMiterMiterFlangeFeatureData::ReliefRatio.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IMiterFlangeFeatureData.ReliefType`
- `IMiterFlangeFeatureData.UseDefaultBendRelief`
