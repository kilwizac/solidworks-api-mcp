---
type: property
interface: ISweptFlangeFeatureData
member: UseDefaultRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.UseDefaultRadius

Gets or sets whether to use the bend radius from the original sheet metal feature in this swept flange feature.

## Signature

```csharp
System.Boolean UseDefaultRadius {get; set;}
```

## Return Value

True to use the original sheet metal bend radius, false to use a custom bend radius (see Remarks)

## Remarks

If this property is false, then use ISweptFlangeFeatureData::BendRadius to get or set a custom bend radius.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISweptFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweptFlangeFeatureData.html)
