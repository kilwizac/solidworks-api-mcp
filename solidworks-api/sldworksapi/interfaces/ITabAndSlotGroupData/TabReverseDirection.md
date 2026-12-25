---
type: property
interface: ITabAndSlotGroupData
member: TabReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ITabAndSlotGroupData.TabReverseDirection

Gets or sets whether to reverse the tab offset from surface value.

## Signature

```csharp
System.Boolean TabReverseDirection {get; set;}
```

## Return Value

True to reverse the tab offset from surface value, false to not

## Remarks

This property is valid only if valid only if ITabAndSlotGroupData::TabHeightType is set to swTabSlotFeatureHeightType_e.OffsetFromSurface.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
