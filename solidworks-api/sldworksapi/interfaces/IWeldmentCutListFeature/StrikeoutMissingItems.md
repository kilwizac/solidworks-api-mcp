---
type: property
interface: IWeldmentCutListFeature
member: StrikeoutMissingItems
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
readonly: false
---

# IWeldmentCutListFeature.StrikeoutMissingItems

Gets or sets whether to strike out missing items in the weldment cut list table.

## Signature

```csharp
System.Boolean StrikeoutMissingItems {get; set;}
```

## Return Value

True to strike out missing items in the weldment cut list table, false to not

## Remarks

Use IWeldmentCutListFeature::KeepMissingItems to determine if missing cut list items are to be shown in the weldment cut list table.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IWeldmentCutListFeature](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldmentCutListFeature.html)

## See Also

- `IWeldmentCutListFeature.KeepCurrentItemNumbers`
- `IWeldmentCutListFeature.SequenceStartNumber`
