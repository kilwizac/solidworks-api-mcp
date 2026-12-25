---
type: property
interface: IView
member: CropViewNoOutline
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings, ui]
readonly: false
---

# IView.CropViewNoOutline

Gets or sets whether to show an outline in this cropped drawing view.

## Signature

```csharp
System.Boolean CropViewNoOutline {get; set;}
```

## Return Value

True to not show an outline, false to show an outline

## Remarks

Call IView::IsCropped to find out if this drawing view is cropped.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Crop Drawing View Using Jagged Outline (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_CSharp.htm)
- [Crop Drawing View Using Jagged Outline (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_VBNET.htm)
- [Crop Drawing View Using Jagged Outline (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_VB.htm)

## See Also

- `IView.Crop2`
- `IView.CropViewJaggedOutline`
- `IView.CropViewJaggedShapeIntensity`
