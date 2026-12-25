---
type: property
interface: ITabAndSlotGroupData
member: TabChamferEdgeTreatmentValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features, geometry]
readonly: false
---

# ITabAndSlotGroupData.TabChamferEdgeTreatmentValue

Gets or sets the chamfer distance for tab edges.

## Signature

```csharp
System.Double TabChamferEdgeTreatmentValue {get; set;}
```

## Return Value

Chamfer distance

## Remarks

This property is valid only if ITabAndSlotGroupData::TabEdgesType is set to swTabEdgesType_e.ChamferEdge.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
