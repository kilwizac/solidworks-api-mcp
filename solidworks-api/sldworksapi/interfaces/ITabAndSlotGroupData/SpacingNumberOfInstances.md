---
type: property
interface: ITabAndSlotGroupData
member: SpacingNumberOfInstances
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ITabAndSlotGroupData.SpacingNumberOfInstances

Gets or sets the number of instances of equally spaced tabs/slots in this group.

## Signature

```csharp
System.Int32 SpacingNumberOfInstances {get; set;}
```

## Return Value

Number of instances

## Remarks

This property is valid only if ITabAndSlotGroupData::SpacingType is set to swTabSlotFeatureSpacingType_e.EqualSpacing.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the ITabAndSlotFeatureData example.
