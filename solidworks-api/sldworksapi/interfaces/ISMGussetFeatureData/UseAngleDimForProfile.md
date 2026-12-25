---
type: property
interface: ISMGussetFeatureData
member: UseAngleDimForProfile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.UseAngleDimForProfile

Gets or sets whether to dimension this gusset using an angle.

## Signature

```csharp
System.Boolean UseAngleDimForProfile {get; set;}
```

## Return Value

True to use an angle to dimension this gusset, false to not

## Remarks

This property is valid only if ISMGussetFeatureData::ProfileDimensionScheme is set to 1.

After setting this property to true, set ISMGussetFeatureData::ProfileAngleDim.

See the ISMGussetFeatureData Remarks.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISMGussetFeatureData.html)
