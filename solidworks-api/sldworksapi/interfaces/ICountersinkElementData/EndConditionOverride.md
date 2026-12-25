---
type: property
interface: ICountersinkElementData
member: EndConditionOverride
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# ICountersinkElementData.EndConditionOverride

Gets or sets whether to override the end condition of this countersink hole element.

## Signature

```csharp
System.Boolean EndConditionOverride {get; set;}
```

## Return Value

True to override the end condition, false to not (see Remarks)

## Remarks

This property can be set only if IAdvancedHoleFeatureData::UseBaselineDimensions is set to false.

Set this property to true and specify IAdvancedHoleElementData::EndCondition to override the end condition.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [ICountersinkElementData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICountersinkElementData.html)
