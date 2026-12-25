---
type: interface
interface: IBalloonOptions
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IBalloonOptions

Allows access to balloon options.

## Remarks

To create a BOM balloon:
1. Select an item for which to create a BOM balloon.
2. Call IModelDocExtension::CreateBalloonOptions to create an IBalloonOptions object.
3. Set the properties on the IBalloonOptions object.
4. Pass the IBalloonOptions object in a call to IModelDocExtension::InsertBOMBalloon2.

## Examples

- [Insert and Show BOM Table and BOM Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_VB.htm)
- [Insert and Show BOM Table and BOM Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_VBNET.htm)
- [Insert and Show BOM Table and BOM Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_CSharp.htm)
- [Example on the help page of IBalloonOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBalloonOptions.html)

## See Also

- `IStackedBalloonOptions`
- `IAutoBalloonOptions`

## Accessors

- `IModelDocExtension.CreateBalloonOptions`
- `INote.GetBalloonOptions`
