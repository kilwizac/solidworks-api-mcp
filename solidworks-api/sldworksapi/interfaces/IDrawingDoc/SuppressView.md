---
type: method
interface: IDrawingDoc
member: SuppressView
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.SuppressView

Hides the selected drawing view.

## Signature

```csharp
void SuppressView()
```

## Remarks

Dependent views are not suppressed.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Automatically Insert Center Marks (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Auto_Insert_Center_Marks_Example_CSharp.htm)
- [Automatically Insert Center Marks (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Auto_Insert_Center_Marks_Example_VBNET.htm)
- [Automatically Insert Center Marks (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Auto_Insert_Center_Marks_Example_VB.htm)

## See Also

- `IDrawingDoc.ActivateView`
- `IDrawingDoc.GetFirstView`
- `IDrawingDoc.HideShowDrawingViews`
- `IDrawingDoc.IGetFirstView`
- `IDrawingDoc.UnsuppressView`
- `IDrawingDoc.ActiveDrawingView`
- `IDrawingDoc.AutomaticViewUpdate`
- `IDrawingDoc.HiddenViewsVisible`
- `IDrawingDoc.IActiveDrawingView`
- `IView.IGetNextView`
- `IView.GetNextView`
