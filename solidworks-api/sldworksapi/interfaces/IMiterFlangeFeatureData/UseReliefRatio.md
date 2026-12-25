---
type: property
interface: IMiterFlangeFeatureData
member: UseReliefRatio
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
readonly: false
---

# IMiterFlangeFeatureData.UseReliefRatio

Gets or sets whether to use the specified relief ratio for this miter flange.

## Signature

```csharp
System.Boolean UseReliefRatio {get; set;}
```

## Return Value

True to use the specified relief ratio, false to not

## Remarks

If this property is True, SOLIDWORKS uses IMiterMiterFlangeFeatureData::ReliefRatio. If it is false, SOLIDWORKS uses IMiterFlangeFeatureData::ReliefDepth and IMiterFlangeFeatureData::ReliefWidth.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IMiterFlangeFeatureData.UseDefaultBendRelief`
- `IMiterFlangeFeatureData.ReliefType`
