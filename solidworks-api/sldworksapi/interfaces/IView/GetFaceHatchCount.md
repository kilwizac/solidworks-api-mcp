---
type: method
interface: IView
member: GetFaceHatchCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, geometry, ui]
---

# IView.GetFaceHatchCount

Gets the number of face hatches in the view.

## Signature

```csharp
System.Int32 GetFaceHatchCount()
```

## Return Value

Number of faces hatches in the view

## Remarks

Call this method before calling IView::IGetFaceHatches to get the size of the array for that method.

To get the number of solid hatches in a detail, broken, or crop view, use IView::GetSolidHatchCount. To get solid hatches in detail, broken, or crop views, use IView::GetSolidHatchInfo or IView::IGetSolidHatchInfo.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Crosshatches on the View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Crosshatches_on_View_Example_VB.htm)

## See Also

- `IView.GetFaceHatches`
- `IView.IGetFaceHatches`
- `IView.ScaleHatchPattern`
- `IModelDoc2.InsertHatchedFace`
