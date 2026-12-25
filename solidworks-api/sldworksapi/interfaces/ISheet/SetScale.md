---
type: method
interface: ISheet
member: SetScale
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP5
categories: [drawings]
---

# ISheet.SetScale

Sets the scale for this drawing sheet.

## Signature

```csharp
System.Boolean SetScale(System.Double Numerator, System.Double Denominator, System.Boolean ScaleAnnoPosition, System.Boolean ScaleAnnoTextHeight)
```

## Parameters

- `Numerator` (System.Double): First value in the scale ratio (n: n)
- `Denominator` (System.Double): Second value in the scale ratio (n: n)
- `ScaleAnnoPosition` (System.Boolean): True if the position of the annotations is scaled, false if not
- `ScaleAnnoTextHeight` (System.Boolean): True if the text height of the annotations is scaled, false if not

## Return Value

True if the scale is set, false if not

## Remarks

You can get the two scale values from the sheet by using ISheet::GetProperties or ISheet::IGetProperties.

You can also set the two scale values by using IDrawingDoc::SetupSheet4 or ISheet::SetProperties. However, you cannot specify the scaling of the position or text height of the annotations. Instead, both of these methods automatically scale the position of the annotations but do not scale the text height of the annotations when the drawing is changed.

## Availability

SOLIDWORKS 2001Plus SP5, Revision Number 10.5

## Examples

- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)

## See Also

- `ISheet.GetSize`
