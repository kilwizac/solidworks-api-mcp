---
type: property
interface: ISMGussetFeatureData
member: ProfileHeightDim
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.ProfileHeightDim

Gets or sets the length of the d2 leg of this gusset.

## Signature

```csharp
System.Double ProfileHeightDim {get; set;}
```

## Return Value

Length of d2 leg

## Remarks

This property is valid only if ISMGussetFeatureData::ProfileDimensionScheme is set to 1.

See the ISMGussetFeatureData Remarks.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISMGussetFeatureData.html)

## See Also

- `ISMGussetFeatureData.ProfileAngleDim`
- `ISMGussetFeatureData.ProfileLengthDim`
- `ISMGussetFeatureData.FlipDimSides`
