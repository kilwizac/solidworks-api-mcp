---
type: property
interface: IModelDocExtension
member: ShowPartRebuildIndicators
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, parts, ui]
readonly: false
---

# IModelDocExtension.ShowPartRebuildIndicators

Gets or sets whether to display rebuild indicators on parts that have out-of-date frozen features.

## Signature

```csharp
System.Boolean ShowPartRebuildIndicators {get; set;}
```

## Return Value

True to display rebuild indicators, false to not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Move Freeze Bar (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VB.htm)
- [Move Freeze Bar (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VBNET.htm)
- [Move Freeze Bar (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_CSharp.htm)

## See Also

- `IModelDocExtension.NeedsRebuild2`
- `IFeature.HasFrozenUpdatePending`
