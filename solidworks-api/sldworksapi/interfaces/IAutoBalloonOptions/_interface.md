---
type: interface
interface: IAutoBalloonOptions
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IAutoBalloonOptions

Allows access to auto balloon options.

## Remarks

To automatically create BOM balloons:
1. Select one or more views or sheets for which to automatically create BOM balloons.
2. Call IDrawingDoc::CreateAutoBalloonOptions to create IAutoBalloonOptions object.
3. Set the properties on IAutoBalloonOptions.
4. Pass IAutoBalloonOptions in a call to IDrawingDoc::AutoBalloon5.

## Examples

- [Add Auto Balloons to Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Autoballoon_to_Face_Example_VB.htm)
- [Add Auto Balloons to Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Autoballoon_to_Face_Example_VBNET.htm)
- [Add Auto Balloons to Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Autoballoon_to_Face_Example_CSharp.htm)

## See Also

- `IBalloonOptions`
- `IStackedBalloonOptions`

## Accessors

- `IDrawingDoc.CreateAutoBalloonOptions`
