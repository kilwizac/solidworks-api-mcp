---
type: property
interface: ISlotMateFeatureData
member: Constraint
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# ISlotMateFeatureData.Constraint

Gets or sets how to constrain the component in the slot of this slot mate.

## Signature

```csharp
System.Int32 Constraint {get; set;}
```

## Return Value

Constraint option as defined in swSlotMateConstraintOptions_e

## Remarks

If this property is set to swSlotMateConstraintOptions_e:
- swSlotMateConstraintOption_Distance, specify the ISlotMateFeatureData::Distance from the end of the slot where to place the component axis.
- swSlotMateConstraintOption_Percent, specify the distance as a ISlotMateFeatureData::Percent of the slot length where to place the component axis.

If this is a slot-to-slot mate, the only valid constraints are:
- swSlotMateConstraintOptions_e.swSlotMateConstraintOption_Free
- swSlotMateConstraintOptions_e.swSlotMateConstraintOption_Centered

To change the endpoint from which the distance is measured, set ISlotMateFeatureData::FlipDirection to true.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [ISlotMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISlotMateFeatureData.html)
