---
type: property
interface: ITabAndSlotGroupData
member: TabOffsetValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ITabAndSlotGroupData.TabOffsetValue

Gets or sets the tab offset value.

## Signature

```csharp
System.Double TabOffsetValue {get; set;}
```

## Return Value

Tab offset value

## Remarks

This property is:
- measured from ITabAndSlotGroupData::SelectionSlotFace

-and-

- valid only if ITabAndSlotGroupData::TabHeightType is set to swTabSlotFeatureHeightType_e.OffsetFromSurface.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
