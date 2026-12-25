---
type: method
interface: IModelDocExtension
member: InsertBOMBalloon2
returns: Note
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, ui]
---

# IModelDocExtension.InsertBOMBalloon2

Inserts a BOM balloon for the selected item.

## Signature

```csharp
Note InsertBOMBalloon2(BalloonOptions BalloonOptions)
```

## Parameters

- `BalloonOptions` (BalloonOptions): IBalloonOptions

## Return Value

Note

## Remarks

To create a single BOM balloon:
1. Select an item for which to create a BOM balloon.
2. Call IModelDocExtension::CreateBalloonOptions to create an IBalloonOptions object.
3. Set the properties on the IBalloonOptions object.
4. Call this method using the IBalloonOptions object in the BalloonOptions argument.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert and Show BOM Table and BOM Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_VB.htm)
- [Insert and Show BOM Table and BOM Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_VBNET.htm)
- [Insert and Show BOM Table and BOM Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_CSharp.htm)

## See Also

- `IModelDocExtension.InsertStackedBalloon2`
- `IDrawingDoc.AutoBalloon5`
- `INote.GetBalloonOptions`
