---
type: method
interface: IModelDocExtension
member: CreateStackedBalloonOptions
returns: StackedBalloonOptions
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, ui]
---

# IModelDocExtension.CreateStackedBalloonOptions

Creates an object that stores options for stacked balloons.

## Signature

```csharp
StackedBalloonOptions CreateStackedBalloonOptions()
```

## Return Value

IStackedBalloonOptions

## Remarks

To create a stack of balloons:
1. Select an item to create the first balloon of the stack.
2. Call this method to create an IStackedBalloonOptions object.
3. Set the properties on the IStackedBalloonOptions object.
4. Pass the IStackedBalloonOptions object in a call to IModelDocExtension::InsertStackedBalloon2.
5. Select one or more items to add one or more balloons to the stack.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert BOM Table and Stacked Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_VB.htm)
- [Insert BOM Table and Stacked Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_VBNET.htm)
- [Insert BOM Table and Stacked Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_BOM_Table_and_Stacked_Balloon_Example_CSharp.htm)

## See Also

- `IModelDocExtension.CreateBalloonOptions`
- `IDrawingDoc.CreateAutoBalloonOptions`
