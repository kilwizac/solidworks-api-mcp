---
type: property
interface: ISMGussetFeatureData
member: OuterCornerFilletRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.OuterCornerFilletRadius

Gets or sets the fillet radius for the outer corners of this gusset.

## Signature

```csharp
System.Double OuterCornerFilletRadius {get; set;}
```

## Return Value

Outer corner fillet radius

## Remarks

This property is valid only if ISMGussetFeatureData::FilletOuterCorners is true.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISMGussetFeatureData.html)

## See Also

- `ISMGussetFeatureData.InnerCornerFilletRadius`
