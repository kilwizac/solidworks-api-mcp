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

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

See the IWeldmentCutListFeature examples.

## See Also

- `IWeldmentCutListFeature.KeepCurrentItemNumbers`
- `IWeldmentCutListFeature.SequenceStartNumber`
