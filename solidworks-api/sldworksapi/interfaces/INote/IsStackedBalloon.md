---
type: method
interface: INote
member: IsStackedBalloon
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
---

# INote.IsStackedBalloon

Gets whether this note is part of a stacked balloon.

## Signature

```csharp
System.Boolean IsStackedBalloon()
```

## Return Value

True if this note is part of a stacked balloon, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert BOM Table and Stacked Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_CSharp.htm)
- [Insert BOM Table and Stacked Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_VBNET.htm)
- [Insert BOM Table and Stacked Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_VB.htm)

## See Also

- `INote.GetBalloonInfo`
- `INote.GetBalloonSize`
- `INote.GetBalloonStack`
- `INote.GetBalloonStyle`
- `INote.GetBomBalloonText`
- `INote.GetBomBalloonTextStyle`
- `INote.HasBalloon`
- `INote.IGetBalloonInfo`
- `INote.IsBomBalloon`
- `INote.IsStackedBalloonMaster`
- `INote.SetBalloon`
- `INote.SetBomBalloonText`
- `INote.GetBalloonOptions`
