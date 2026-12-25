---
type: property
interface: IAdvancedHoleElementData
member: EndCondition
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IAdvancedHoleElementData.EndCondition

Gets or sets the end condition for this Advanced Hole element.

## Signature

```csharp
System.Int32 EndCondition {get; set;}
```

## Return Value

End condition (see Remarks)

## Remarks

Valid end conditions for the Advanced Hole as defined in swEndConditions_e:
- swEndCondBlind
- swEndCondThroughAll
- swEndCondUpToNext
- swEndCondOffsetFromSurface
- swEndCondUpToSelection

This property can be set for a given hole element only when its corresponding override property is set to true:
- ICounterboreElementData::EndConditionOverride
- ICountersinkElementData::EndConditionOverride
- ITaperedTapElementData::EndConditionOverride

- and -

- IAdvancedHoleFeatureData::UseBaselineDimensions is set to false.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAdvancedHoleElementData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedHoleElementData.html)

## See Also

- `IStraightTapElementData.Equation`
- `IAdvancedHoleElementData.OffsetDistance`
- `IAdvancedHoleElementData.OffsetReverseDirection`
