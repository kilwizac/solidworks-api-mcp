---
type: method
interface: INote
member: GetBalloonStack
returns: BalloonStack
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
---

# INote.GetBalloonStack

Gets the balloon stack for this balloon note.

## Signature

```csharp
BalloonStack GetBalloonStack()
```

## Return Value

Balloon stack for this balloon note

## Remarks

If this note is not part of a balloon stack, then this method returns null or nothing. To determine if a note is part of a balloon stack, use INote::IsStackedBalloon.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Balloon to Stacked Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Balloon_to_Stacked_Balloon_Example_CSharp.htm)
- [Add Balloon to Stacked Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Balloon_to_Stacked_Balloon_Example_VBNET.htm)
- [Add Balloon to Stacked Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Balloon_to_Stacked_Balloon_Example_VB.htm)

## See Also

- `INote.GetBalloonInfo`
- `INote.GetBalloonSize`
- `INote.GetBalloonStyle`
- `INote.GetBomBalloonText`
- `INote.GetBomBalloonTextStyle`
- `INote.HasBalloon`
- `INote.IGetBalloonInfo`
- `INote.IsBomBalloon`
- `INote.IsStackedBalloon`
- `INote.SetBalloon`
- `INote.SetBomBalloonText`
- `INote.MakeStackedBalloon`
- `INote.GetBalloonOptions`
