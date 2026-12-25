---
type: method
interface: IDrawingDoc
member: AutoBalloon5
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.AutoBalloon5

Automatically inserts BOM balloons in selected drawing views.

## Signature

```csharp
System.Object AutoBalloon5(AutoBalloonOptions BalloonOptions)
```

## Parameters

- `BalloonOptions` (AutoBalloonOptions): IAutoBalloonOptions

## Return Value

Array of INotes

## Remarks

This method automatically inserts BOM balloons for bill of materials items in selected drawing views. If a drawing sheet is selected, BOM balloons are automatically inserted for all of the drawing views on that drawing sheet.

To automatically insert BOM balloons:
1. Select one or more views or sheets for which to automatically create BOM balloons.
2. Call IDrawingDoc::CreateAutoBalloonOptions to create an IAutoBalloonOptions object.
3. Set the properties on the IAutoBalloonOptions object.
4. Call this method using the IAutoBalloonOptions object in the BalloonOptions argument.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Add Autoballoons to Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Autoballoon_to_Face_Example_VB.htm)
- [Add Autoballoons to Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Autoballoon_to_Face_Example_VBNET.htm)
- [Add Autoballoons to Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Autoballoon_to_Face_Example_CSharp.htm)

## See Also

- `IModelDocExtension.InsertBOMBalloon2`
- `IModelDocExtension.InsertStackedBalloon2`
