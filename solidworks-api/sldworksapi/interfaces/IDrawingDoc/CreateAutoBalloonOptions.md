---
type: method
interface: IDrawingDoc
member: CreateAutoBalloonOptions
returns: AutoBalloonOptions
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateAutoBalloonOptions

Creates an object that stores auto balloon options.

## Signature

```csharp
AutoBalloonOptions CreateAutoBalloonOptions()
```

## Return Value

IAutoBalloonOptions

## Remarks

To automatically create BOM balloons:
1. Select one or more views or sheets for which to automatically create BOM balloons.
2. Call this method to create an IAutoBalloonOptions object.
3. Set the properties on the IAutoBalloonOptions object.
4. Pass the IAutoBalloonOptions object in a call to IDrawingDoc::AutoBalloon5.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Add Autoballoons to Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Autoballoon_to_Face_Example_CSharp.htm)
- [Add Autoballoons to Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Autoballoon_to_Face_Example_VBNET.htm)
- [Add Autoballoons to Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Autoballoon_to_Face_Example_VB.htm)

## See Also

- `IModelDocExtension.CreateBalloonOptions`
- `IModelDocExtension.CreateStackedBalloonOptions`
