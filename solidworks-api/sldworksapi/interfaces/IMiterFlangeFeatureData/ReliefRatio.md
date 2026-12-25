---
type: property
interface: IMiterFlangeFeatureData
member: ReliefRatio
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
readonly: false
---

# IMiterFlangeFeatureData.ReliefRatio

gets or sets the relief ratio for this miter flange.

## Signature

```csharp
System.Double ReliefRatio {get; set;}
```

## Return Value

Relief ratio for rectangular or obround miter flanges

## Remarks

SOLIDWORKS uses this property only if IMiterMiterFlangeFeatureData::UseReliefRatio is True. If IMiterMiterFlangeFeatureData::UseReliefRatio is false, then SOLIDWORKS uses IMiterFlangeFeatureData::ReliefDepth with IMiterFlangeFeatureData::ReliefWidth.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IMiterFlangeFeatureData.ReliefType`
- `IMiterFlangeFeatureData.UseDefaultBendRelief`
