---
type: property
interface: ITabAndSlotGroupData
member: Spacing
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ITabAndSlotGroupData.Spacing

Gets or sets the spacing between tabs/slots.

## Signature

```csharp
System.Double Spacing {get; set;}
```

## Return Value

Spacing between tabs

## Remarks

This property is valid only if ITabAndSlotGroupData::SpacingType is set to swTabSlotFeatureSpacingType_e.SpacingLength.

The value of this property drives the number of instances.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
