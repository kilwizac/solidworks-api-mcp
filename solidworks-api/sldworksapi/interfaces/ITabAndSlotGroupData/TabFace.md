---
type: property
interface: ITabAndSlotGroupData
member: TabFace
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features, geometry]
readonly: false
---

# ITabAndSlotGroupData.TabFace

Gets or sets the tab face that defines the tab thickness.

## Signature

```csharp
System.Object TabFace {get; set;}
```

## Return Value

IFace2

## Remarks

The value of this property is a planar face that is shared with ITabAndSlotGroupData::SelectionTabEdge of thickness, ITabAndSlotGroupData::TabThickness.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
