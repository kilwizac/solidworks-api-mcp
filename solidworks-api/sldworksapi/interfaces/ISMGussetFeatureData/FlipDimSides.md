---
type: property
interface: ISMGussetFeatureData
member: FlipDimSides
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.FlipDimSides

Gets or sets whether to swap the gusset legs in the dimensioning scheme.

## Signature

```csharp
System.Boolean FlipDimSides {get; set;}
```

## Return Value

True to swap the gusset legs in the dimensioning scheme, false to not

## Remarks

ISMGussetFeatureData::ProfileHeightDim corresponds to the d2 leg and ISMGussetFeatureData::ProfileLengthDim corresponds to the d1 leg in the dimensioning scheme. This property allows you to swap the d2 and d1 legs in order to change the gusset dimension profile.

See the ISMGussetFeatureData Remarks.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISMGussetFeatureData.html)

## See Also

- `ISMGussetFeatureData.ProfileAngleDim`
- `ISMGussetFeatureData.ProfileDimensionScheme`
- `ISMGussetFeatureData.UseAngleDimForProfile`
