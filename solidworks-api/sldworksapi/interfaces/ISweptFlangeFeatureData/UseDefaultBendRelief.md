---
type: property
interface: ISweptFlangeFeatureData
member: UseDefaultBendRelief
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.UseDefaultBendRelief

Gets or sets whether to use the bend relief from the original sheet metal feature in this swept flange feature.

## Signature

```csharp
System.Boolean UseDefaultBendRelief {get; set;}
```

## Return Value

True to use the default bend relief, false to specify custom bend relief values (see Remarks)

## Remarks

For cylindrical/conical swept flanges, this property is valid only during creation.

If this property is false, then you can set:
- ISweptFlangeFeatureData::ReliefType
- ISweptFlangeFeatureData::UseReliefRatio

If ISweptFlangeFeatureData::UseReliefRatio is:
- True, then you can set ISweptFlangeFeatureData::ReliefRatio.
- False, then you can set ISweptFlangeFeatureData::ReliefDepth and ISweptFlangeFeatureData::ReliefWidth.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISweptFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweptFlangeFeatureData.html)
