---
type: interface
interface: IStackedBalloonOptions
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IStackedBalloonOptions

Allows access to stacked balloon options.

## Remarks

To create a stack of balloons:
1. Select an item to create the first balloon in the stack.
2. Call IModelDocExtension::CreateStackedBalloonOptions to create an IStackedBalloonOptions object.
3. Set the properties on the IStackedBalloonOptions object.
4. Pass the IStackedBalloonOptions object in a call to IModelDocExtension::InsertStackedBalloon2.
5. Select one or more items to add to the stack.

## Examples

- [Insert BOM Table and Stacked Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_CSharp.htm)
- [Insert BOM Table and Stacked Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_VBNET.htm)
- [Insert BOM Table and Stacked Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_VB.htm)

## See Also

- `IAutoBalloonOptions`
- `IBalloonOptions`
- `INote.MakeStackedBalloon`

## Accessors

- `IModelDocExtension.CreateStackedBalloonOptions`
