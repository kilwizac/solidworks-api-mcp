---
type: property
interface: IScaleFeatureData
member: ScaleUniform
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP2
categories: [features]
readonly: false
---

# IScaleFeatureData.ScaleUniform

Gets or sets the uniform scaling factor for this scale feature when uniform scaling is enabled.

## Signature

```csharp
System.Double ScaleUniform {get; set;}
```

## Return Value

Value for the uniform scaling factor

## Remarks

You can use:
- IScaleFeatureData::IsUniform to enable or disable uniform scaling.
  - or -
- IScaleFeatureData::GetScale or IScaleFeatureData::SetScale to get or set all of the scaling-related values, including uniform scaling, in the same call.

NOTE: If uniform scaling is disabled, then use these properties to get or set the individual scaling values:
- IScaleFeatureData::ScaleX
- IScaleFeatureData::ScaleY
- IScaleFeatureData::ScaleZ

## Availability

SOLIDWORKS 2003 SP2 and later

## Examples

- [IScaleFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IScaleFeatureData.html)
