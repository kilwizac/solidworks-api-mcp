---
type: method
interface: INote
member: GetBomBalloonTextStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote.GetBomBalloonTextStyle

Gets the text style of this BOM balloon note.

## Signature

```csharp
System.Int32 GetBomBalloonTextStyle(System.Boolean WhichOne)
```

## Parameters

- `WhichOne` (System.Boolean): True for the upper text, false for the lower text

## Return Value

Balloon text style as defined in swDetailingNoteTextContent_e

## Remarks

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Set BOM Balloon Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_BOM_Balloon_Example_VB.htm)
- [Get BOM Balloon Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_CSharp.htm)
- [Get BOM Balloon Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VBNET.htm)
- [Get BOM Balloon Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VB.htm)

## See Also

- `INote.GetBalloonInfo`
- `INote.GetBalloonSize`
- `INote.GetBalloonStack`
- `INote.GetBalloonStyle`
- `INote.GetBomBalloonText`
- `INote.HasBalloon`
- `INote.IGetBalloonInfo`
- `INote.IsBomBalloon`
- `INote.IsStackedBalloon`
- `INote.IsStackedBalloonMaster`
- `INote.SetBalloon`
- `INote.SetBomBalloonText`
- `IModelDocExtension.InsertBOMBalloon`
- `INote.GetBalloonOptions`
