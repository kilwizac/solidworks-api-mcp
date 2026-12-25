---
type: property
interface: IAdvancedHoleElementData
member: BlindDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IAdvancedHoleElementData.BlindDepth

Gets or sets the depth for the blind end condition of this Advanced Hole element.

## Signature

```csharp
System.Double BlindDepth {get; set;}
```

## Return Value

Blind depth

## Remarks

This property is valid only if IAdvancedHoleFeatureData::UseBaselineDimensions is set to false, IAdvancedHoleElementData::EndCondition is set to swEndConditions_e.swEndCondBlind, and the hole element's corresponding override property is set to true:
- ICounterboreElementData::EndConditionOverride
- ICountersinkElementData::EndConditionOverride
- ITaperedTapElementData::EndConditionOverride

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAdvancedHoleElementData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedHoleElementData.html)

## See Also

- `IStraightTapElementData.Equation`
