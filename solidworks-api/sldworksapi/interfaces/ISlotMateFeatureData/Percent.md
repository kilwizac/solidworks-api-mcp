---
type: property
interface: ISlotMateFeatureData
member: Percent
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# ISlotMateFeatureData.Percent

Gets or sets the percent of slot length where to place the component axis in this slot mate.

## Signature

```csharp
System.Double Percent {get; set;}
```

## Return Value

Percent of slot length

## Remarks

This property is valid only if ISlotMateFeatureData::Constraint is set to swSlotMateConstraintOptions_e.swSlotMateConstraintOption_Percent.

To change the endpoint from which the distance is measured, set ISlotMateFeatureData::FlipDirection to true.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
