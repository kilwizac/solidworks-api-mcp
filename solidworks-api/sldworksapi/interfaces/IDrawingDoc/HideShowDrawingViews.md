---
type: method
interface: IDrawingDoc
member: HideShowDrawingViews
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.HideShowDrawingViews

Sets whether to hide or show hidden drawing views.

## Signature

```csharp
void HideShowDrawingViews()
```

## Remarks

If this setting is enabled, then SOLIDWORKS shows drawing views that were hidden using IDrawingDoc::SuppressView with an X.

## Examples

- [Display Hidden Lines in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Hidden_Lines_in_Drawing_Example_VB.htm)
- [Display Hidden Lines in Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Hidden_Lines_in_Drawing_Example_VBNET.htm)
- [Display Hidden Lines in Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Hidden_Lines_in_Drawing_Example_CSharp.htm)

## See Also

- `IDrawingDoc.ActivateView`
- `IDrawingDoc.SuppressView`
- `IDrawingDoc.UnsuppressView`
- `IDrawingDoc.ViewDisplayHidden`
- `IDrawingDoc.ViewDisplayHiddengreyed`
- `IDrawingDoc.ViewDisplayShaded`
- `IDrawingDoc.ViewDisplayWireframe`
- `IDrawingDoc.ViewFullPage`
- `IDrawingDoc.ViewHlrQuality`
- `IDrawingDoc.ActiveDrawingView`
- `IDrawingDoc.AutomaticViewUpdate`
- `IDrawingDoc.HiddenViewsVisible`
- `IDrawingDoc.IActiveDrawingView`
