---
type: method
interface: IModelDocExtension
member: InsertStackedBalloon2
returns: Note
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, ui]
---

# IModelDocExtension.InsertStackedBalloon2

Inserts a stack of balloons for selected items.

## Signature

```csharp
Note InsertStackedBalloon2(StackedBalloonOptions BalloonOptions)
```

## Parameters

- `BalloonOptions` (StackedBalloonOptions): IStackedBalloonOptions

## Return Value

Note

## Remarks

To create a stack of balloons:
1. Select an item to insert the first balloon on the stack.
2. Call IModelDocExtension::CreateStackedBalloonOptions to create an IStackedBalloonOptions object.
3. Set the properties on the IStackedBalloonOptions object.
4. Call this method using the IStackedBalloonOptions object in the BalloonOptions argument.
5. Select one or more items to add one or more balloons to the stack.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert BOM Table and Stacked Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_VB.htm)
- [Insert BOM Table and Stacked Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_VBNET.htm)
- [Insert BOM Table and Stacked Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_CSharp.htm)

## See Also

- `INote.IsStackedBalloon`
- `IBalloonStack`
- `IModelDocExtension.InsertBOMBalloon2`
- `IDrawingDoc.AutoBalloon5`
- `INote.MakeStackedBalloon`
- `INote.GetBalloonOptions`
