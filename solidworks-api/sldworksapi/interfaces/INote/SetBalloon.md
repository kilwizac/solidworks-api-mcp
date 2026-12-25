---
type: method
interface: INote
member: SetBalloon
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
---

# INote.SetBalloon

Sets the balloon style, size, and fit for this note.

## Signature

```csharp
System.Boolean SetBalloon(System.Int32 Style, System.Int32 Size)
```

## Parameters

- `Style` (System.Int32): Balloon style as defined in swBalloonStyle_e
- `Size` (System.Int32): Balloon size or fit as defined in swBalloonFit_e

## Return Value

True if the style and size are successfully set, false if not

## Remarks

If the style is specified as swBS_None, the size value is ignored.

The swBS_SplitCirc style is not valid for use with this method. If it is used, then the style is set to swBS_None instead.

If an invalid style or size is specified (one that is not in the enumeration), this method returns false and no action is taken.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Insert Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Note_Example_VB.htm)
- [Create Block Definition and Insert Block Instance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_VB.htm)
- [Create Block Definition and Insert Block Instance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_CSharp.htm)
- [Create Block Definition and Insert Block Instance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Block_Definition_and_Insert_Block_Instance_Example_VBNET.htm)

## See Also

- `INote.GetBalloonInfo`
- `INote.GetBalloonSize`
- `INote.GetBalloonStack`
- `INote.GetBomBalloonText`
- `INote.GetBomBalloonTextStyle`
- `INote.HasBalloon`
- `INote.IGetBalloonInfo`
- `INote.IsBomBalloon`
- `INote.IsStackedBalloon`
- `INote.IsStackedBalloonMaster`
- `INote.SetBomBalloonText`
- `INote.GetBalloonOptions`
