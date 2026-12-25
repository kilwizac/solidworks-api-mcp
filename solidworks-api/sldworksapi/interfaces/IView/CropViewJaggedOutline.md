---
type: property
interface: IView
member: CropViewJaggedOutline
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings, ui]
readonly: false
---

# IView.CropViewJaggedOutline

Gets or sets whether to use a jagged outline in this cropped drawing view.

## Signature

```csharp
System.Boolean CropViewJaggedOutline {get; set;}
```

## Return Value

True to use a jagged outline, false to not (see Remarks)

## Remarks

Call IView::IsCropped to find out if this drawing view is cropped.

IView::CropViewJaggedOutline is only available when IView::CropViewNoOutline is false.

To set the intensity of the jagged outline, call IView::CropViewJaggedShapeIntensity.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Crop Drawing View Using Jagged Outline (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_CSharp.htm)
- [Crop Drawing View Using Jagged Outline (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_VBNET.htm)
- [Crop Drawing View Using Jagged Outline (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_VB.htm)

## See Also

- `IView.Crop2`
