---
type: property
interface: IWeldmentCutListFeature
member: KeepMissingItems
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
readonly: false
---

# IWeldmentCutListFeature.KeepMissingItems

Gets or sets whether to continue to show cut list items that were deleted from the weldment in the weldment cut list table.

## Signature

```csharp
System.Boolean KeepMissingItems {get; set;}
```

## Return Value

True to keep missing cut list items, false to not

## Remarks

Use IWeldmentCutListFeature::StrikeoutMissingItems to determine if deleted items are to be shown with strikeout formatting in the weldment cut list table.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IWeldmentCutListFeature.KeepCurrentItemNumbers`
- `IWeldmentCutListFeature.SequenceStartNumber`
