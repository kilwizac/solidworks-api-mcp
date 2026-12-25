---
type: property
interface: IWidthMateFeatureData
member: PercentDistanceFromEnd
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
readonly: false
---

# IWidthMateFeatureData.PercentDistanceFromEnd

Gets or sets the percentage of distance from the end of this width mate.

## Signature

```csharp
System.Double PercentDistanceFromEnd {get; set;}
```

## Return Value

Percentage of distance from the end

## Remarks

This property is valid only if IWidthMateFeatureData::ConstraintType is set to swMateWidthOptions_e.swMateWidth_Percent.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
