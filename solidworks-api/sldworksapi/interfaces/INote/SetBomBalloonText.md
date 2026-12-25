---
type: method
interface: INote
member: SetBomBalloonText
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [dimensions]
---

# INote.SetBomBalloonText

Sets the text for this BOM balloon note.

## Signature

```csharp
System.Boolean SetBomBalloonText(System.Int32 UpperTextStyle, System.String UpperText, System.Int32 LowerTextStyle, System.String LowerText)
```

## Parameters

- `UpperTextStyle` (System.Int32): Style for the upper text as defined in swDetailingNoteTextContent_e
- `UpperText` (System.String): Upper text
- `LowerTextStyle` (System.Int32): Style for the lower text as defined in swDetailingNoteTextContent_e
- `LowerText` (System.String): Lower text

## Return Value

True if successfully returned, false if not

## Remarks

If the upper- or lower-text style is swBalloonTextQuantity or swBalloonTextItemNumber, then SOLIDWORKS ignores the specified upper or lower text.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Set BOM Balloon Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_BOM_Balloon_Example_VB.htm)
- [Get Balloon Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_CSharp.htm)
- [Get Balloon Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VBNET.htm)
- [Get Balloon Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VB.htm)

## See Also

- `INote.GetBalloonInfo`
- `INote.GetBalloonSize`
- `INote.GetBalloonStack`
- `INote.GetBalloonStyle`
- `INote.GetBomBalloonText`
- `INote.GetBomBalloonTextStyle`
- `INote.HasBalloon`
- `INote.IsBomBalloon`
- `INote.IsStackedBalloon`
- `INote.IsStackedBalloonMaster`
- `INote.SetBalloon`
- `IModelDocExtension.InsertBOMBalloon`
- `INote.GetBalloonOptions`
