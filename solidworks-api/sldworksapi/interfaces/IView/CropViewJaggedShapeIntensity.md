---
type: property
interface: IView
member: CropViewJaggedShapeIntensity
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings, ui]
readonly: false
---

# IView.CropViewJaggedShapeIntensity

Gets or sets the shape intensity of the jagged outline in this cropped drawing view.

## Signature

```csharp
System.Int32 CropViewJaggedShapeIntensity {get; set;}
```

## Return Value

Shape intensity of the jagged outline; valid range is 1 (most) to 5 (least) (see Remarks)

## Remarks

Call IView::IsCropped to find out if this drawing view is cropped.

IView::CropViewJaggedShapeIntensity is only available when IView::CropViewJaggedOutline is true and IView::CropViewNoOutline is false.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Crop Drawing View Using Jagged Outline (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_CSharp.htm)
- [Crop Drawing View Using Jagged Outline (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_VBNET.htm)
- [Crop Drawing View Using Jagged Outline (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_VB.htm)

## See Also

- `IView.Crop2`
