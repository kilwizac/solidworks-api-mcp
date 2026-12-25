---
type: property
interface: ISMGussetFeatureData
member: FilletInnerCorners
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.FilletInnerCorners

Gets or sets whether to fillet the inner corners of this gusset.

## Signature

```csharp
System.Boolean FilletInnerCorners {get; set;}
```

## Return Value

True to fillet the inner corners of this gusset, false to not

## Remarks

After setting this property, set ISMGussetFeatureData::InnerCornerFilletRadius.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISMGussetFeatureData.html)

## See Also

- `ISMGussetFeatureData.FilletOuterCorners`
