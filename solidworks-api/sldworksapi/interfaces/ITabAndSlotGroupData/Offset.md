---
type: property
interface: ITabAndSlotGroupData
member: Offset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ITabAndSlotGroupData.Offset

Gets or sets whether to offset the tabs/slots from the edge of the model.

## Signature

```csharp
System.Boolean Offset {get; set;}
```

## Return Value

True to offset the tabs/slots, false to not

## Remarks

If you set this property to true, also set:
- ITabAndSlotGroupData::D1OffsetFromStart
- ITabAndSlotGroupData::D2OffsetFromEnd

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [ITabAndSlotFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ITabAndSlotFeatureData.html)
