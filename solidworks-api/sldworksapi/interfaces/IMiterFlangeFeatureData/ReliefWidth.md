---
type: property
interface: IMiterFlangeFeatureData
member: ReliefWidth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
readonly: false
---

# IMiterFlangeFeatureData.ReliefWidth

Gets or sets the relief width for this miter flange.

## Signature

```csharp
System.Double ReliefWidth {get; set;}
```

## Return Value

Relief width for this miter flange

## Remarks

SOLIDWORKS uses this property with IMiterFlangeFeatureData::ReliefDepth only if IMiterMiterFlangeFeatureData::UseReliefRatio is false. If IMiterMiterFlangeFeatureData::UseReliefRatio is True, then SOLIDWORKS uses IMiterMiterFlangeFeatureData::ReliefRatio.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IMiterFlangeFeatureData.ReliefType`
- `IMiterFlangeFeatureData.UseDefaultBendRelief`
