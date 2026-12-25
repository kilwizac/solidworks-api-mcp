---
type: property
interface: IAdvancedHoleElementData
member: SelectionEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features, selections]
readonly: false
---

# IAdvancedHoleElementData.SelectionEntity

Gets or sets the entity used to specify the Up to Selection or Offset from Surface end condition for this Advanced Hole element.

## Signature

```csharp
System.Object SelectionEntity {get; set;}
```

## Return Value

End condition entity

## Remarks

This property is valid only when IAdvancedHoleElementData::EndCondition is set to swEndConditions_e:
- swEndCondOffsetFromSurface (end condition entity is a face, surface, plane, edge, or vertex)

- or -

- swEndCondUpToSelection (end condition entity is a face, surface, or plane)

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
