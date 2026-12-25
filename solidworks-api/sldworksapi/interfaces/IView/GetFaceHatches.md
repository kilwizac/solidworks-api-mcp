---
type: method
interface: IView
member: GetFaceHatches
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, geometry, ui]
---

# IView.GetFaceHatches

Gets the face hatches in the view.

## Signature

```csharp
System.Object GetFaceHatches()
```

## Return Value

Face hatches in the view

## Remarks

To get the number of solid hatches in a detail, broken, or crop view, use IView::GetSolidHatchCount. To get solid hatches in detail, broken, or crop views, use IView::GetSolidHatchInfo or IView::IGetSolidHatchInfo.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Face Hatch Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Face_Hatch_Data_Example_CSharp.htm)
- [Get Face Hatch Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Face_Hatch_Data_Example_VBNET.htm)
- [Get Face Hatch Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Face_Hatch_Data_Example_VB.htm)

## See Also

- `IView.GetFaceHatchCount`
- `IView.IGetFaceHatches`
- `IView.ScaleHatchPattern`
- `IModelDoc2.InsertHatchedFace`
