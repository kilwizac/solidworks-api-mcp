---
type: property
interface: ITabAndSlotGroupData
member: TabFilletEdgeTreatmentValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features, geometry]
readonly: false
---

# ITabAndSlotGroupData.TabFilletEdgeTreatmentValue

Gets or sets the fillet radius for tab edges.

## Signature

```csharp
System.Double TabFilletEdgeTreatmentValue {get; set;}
```

## Return Value

Fillet radius

## Remarks

This property is valid only if ITabAndSlotGroupData::TabEdgesType is set to swTabEdgesType_e.FilletEdge.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
