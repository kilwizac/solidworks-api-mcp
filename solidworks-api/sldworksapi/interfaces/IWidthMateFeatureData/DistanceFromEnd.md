---
type: property
interface: IWidthMateFeatureData
member: DistanceFromEnd
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
readonly: false
---

# IWidthMateFeatureData.DistanceFromEnd

Gets or sets the distance from the end of this width mate.

## Signature

```csharp
System.Double DistanceFromEnd {get; set;}
```

## Return Value

Distance from the end

## Remarks

This property is valid only if IWidthMateFeatureData::ConstraintType is set to swMateWidthOptions_e.swMateWidth_Dimension.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
