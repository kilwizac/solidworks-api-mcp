---
type: method
interface: INote
member: IsBomBalloon
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [dimensions]
---

# INote.IsBomBalloon

Gets whether this note has a BOM balloon.

## Signature

```csharp
System.Boolean IsBomBalloon()
```

## Return Value

True if the note has a BOM balloon, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get BOM Balloon Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_BOM_Balloon_Properties_Example_VB.htm)
- [Set BOM Balloon Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_BOM_Balloon_Example_VB.htm)
- [Insert and Show BOM Table and BOM Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_CSharp.htm)
- [Insert and Show BOM Table and BOM Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_VBNET.htm)
- [Insert and Show BOM Table and BOM Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_VB.htm)

## See Also

- `INote.GetBalloonInfo`
- `INote.GetBalloonSize`
- `INote.GetBalloonStack`
- `INote.GetBalloonStyle`
- `INote.GetBomBalloonText`
- `INote.GetBomBalloonTextStyle`
- `INote.HasBalloon`
- `INote.IGetBalloonInfo`
- `INote.IsStackedBalloon`
- `INote.IsStackedBalloonMaster`
- `INote.SetBalloon`
- `INote.SetBomBalloonText`
- `IModelDocExtension.InsertBOMBalloon`
- `INote.GetBalloonOptions`
