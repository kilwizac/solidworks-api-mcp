---
type: method
interface: IModelDocExtension
member: CreateBalloonOptions
returns: BalloonOptions
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, ui]
---

# IModelDocExtension.CreateBalloonOptions

Creates an object that stores BOM balloon options.

## Signature

```csharp
BalloonOptions CreateBalloonOptions()
```

## Return Value

IBalloonOptions

## Remarks

To create a single BOM balloon:
1. Select an item for which to create a BOM balloon.
2. Call this method to create an IBalloonOptions object.
3. Set the properties on the IBalloonOptions object.
4. Pass the IBalloonOptions object in a call to IModelDocExtension::InsertBOMBalloon2.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert and Show BOM Table and BOM Balloon (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_CSharp.htm)
- [Insert and Show BOM Table and BOM Balloon (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_VB.htm)
- [Insert and Show BOM Table and BOM Balloon (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Show_BOM_Table_and_BOM_Balloon_Example_VB.htm)

## See Also

- `IModelDocExtension.CreateStackedBalloonOptions`
- `IDrawingDoc.CreateAutoBalloonOptions`
