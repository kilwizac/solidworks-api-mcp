---
type: property
interface: ITabAndSlotGroupData
member: TabHeightValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ITabAndSlotGroupData.TabHeightValue

Gets or sets the tab height.

## Signature

```csharp
System.Double TabHeightValue {get; set;}
```

## Return Value

Tab height

## Remarks

This property is valid only if ITabAndSlotGroupData::TabHeightType is set to swTabSlotFeatureHeightType_e.Blind.

See the Remarks for ITabAndSlotGroupData::TabHeightType.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
