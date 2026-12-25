---
type: method
interface: IView
member: Crop2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings, ui]
---

# IView.Crop2

Crops this view using the selected closed sketch profile.

## Signature

```csharp
System.Int32 Crop2(System.Boolean JaggedOutline, System.Boolean NoOutline, System.Int32 ShapeIntensity)
```

## Parameters

- `JaggedOutline` (System.Boolean): True to use a jagged outline, false to not; only valid if NoOutline is false
- `NoOutline` (System.Boolean): True to not show an outline, false to show an outline
- `ShapeIntensity` (System.Int32): Shape intensity of the jagged outline; valid range is 1 (most) to 5 (least); only valid if JaggedOutline is true

## Return Value

Crop view status as defined in swCropViewErrors_e

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Crop Drawing View Using Jagged Outline (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_CSharp.htm)
- [Crop Drawing View Using Jagged Outline (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_VBNET.htm)
- [Crop Drawing View Using Jagged Outline (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Crop_Drawing_View_Using_Jagged_Outline_Example_VB.htm)

## See Also

- `IView.IsCropped`
- `IView.CropViewJaggedOutline`
- `IView.CropViewJaggedShapeIntensity`
- `IView.CropViewNoOutline`
