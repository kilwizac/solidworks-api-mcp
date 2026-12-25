---
type: property
interface: IBomFeature
member: PartConfigurationGrouping
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP3
categories: [drawings, features, parts]
readonly: false
---

# IBomFeature.PartConfigurationGrouping

Gets and sets the part configuration grouping for this BOM table.

## Signature

```csharp
System.Int32 PartConfigurationGrouping {get; set;}
```

## Return Value

Grouping as defined in swPartConfigurationGroupingOption_e

## Remarks

This property corresponds to the Part Configuration Grouping section in the Bill of Materials PropertyManager, which displays when you create or edit a BOM table in an assembly drawing.

## Availability

SOLIDWORKS 2011 SP03, Revision Number 19.3

## See Also

- `IBomTableAnnotation.GetComponents2`
- `IBomTableAnnotation.IGetComponents2`
- `IBomTableAnnotation.GetComponentsCount2`
- `IBomFeature.DisplayAsOneItem`
