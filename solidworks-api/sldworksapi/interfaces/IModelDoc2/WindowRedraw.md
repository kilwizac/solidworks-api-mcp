---
type: method
interface: IModelDoc2
member: WindowRedraw
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.WindowRedraw

Redraws the current window.

## Signature

```csharp
void WindowRedraw()
```

## Remarks

The current window includes the FeatureManager design tree view and the graphics area or graphics areas if you are using the window splitter.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert a Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Note_Example_VB.htm)
- [Running or Attaching to a SOLIDWORKS Session (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS_Visible_or_BackGround_Example_VB.htm)
- [Anchor a Note (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_CSharp.htm)
- [Anchor a Note (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_VBNET.htm)
- [Anchor a Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_VB.htm)

## See Also

- `IModelDoc2.GraphicsRedraw2`
- `IModelView.DrawHighlightedItems`
- `IModelView.DrawTransparentFeatureTree`
- `IModelView.SuppressWaitCursorDuringRedraw`
