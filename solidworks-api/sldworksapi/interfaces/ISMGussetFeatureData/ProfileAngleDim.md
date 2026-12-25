---
type: property
interface: ISMGussetFeatureData
member: ProfileAngleDim
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.ProfileAngleDim

Gets or sets the angle formed by the intersection of this gusset with one face adjacent to the bend of the sheet metal part.

## Signature

```csharp
System.Double ProfileAngleDim {get; set;}
```

## Return Value

Angle formed where gusset intersects the sheet metal part

## Remarks

This property is valid only if ISMGussetFeatureData::UseAngleDimForProfile is true and ISMGussetFeatureData::ProfileDimensionScheme is set to 1.

See the ISMGussetFeatureData Remarks.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples for ISMGussetFeatureData.

## See Also

- `ISMGussetFeatureData.ProfileHeightDim`
- `ISMGussetFeatureData.ProfileLengthDim`
- `ISMGussetFeatureData.FlipDimSides`
