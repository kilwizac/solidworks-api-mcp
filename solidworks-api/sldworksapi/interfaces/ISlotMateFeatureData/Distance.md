---
type: property
interface: ISlotMateFeatureData
member: Distance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# ISlotMateFeatureData.Distance

Gets or sets the distance from the end of the slot where to place the component axis in this slot mate.

## Signature

```csharp
System.Double Distance {get; set;}
```

## Return Value

Distance from the end of the slot

## Remarks

This property is valid only if ISlotMateFeatureData::Constraint is set to swSlotMateConstraintOptions_e.swSlotMateConstraintOption_Distance.

To change the endpoint from which the distance is measured, set ISlotMateFeatureData::FlipDirection to true.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
