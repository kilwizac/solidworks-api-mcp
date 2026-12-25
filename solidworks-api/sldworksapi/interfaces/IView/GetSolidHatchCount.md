---
type: method
interface: IView
member: GetSolidHatchCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings, ui]
---

# IView.GetSolidHatchCount

Gets the number of visible solid-fill hatches in a detail, break, or crop view and the size of the array for their boundary data.

## Signature

```csharp
System.Int32 GetSolidHatchCount(out System.Int32 ArraySize)
```

## Parameters

- `ArraySize` (System.Int32): Number of solid-fill hatches

## Return Value

Size of the array for the solid-fill hatches boundary data

## Remarks

To get information about solid-fill hatches in drawing views, use IView::GetFaceHatchCount, IView::GetFaceHatches, and IView::IGetFaceHatches.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Solid-fill Hatch Information (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid-fill_Hatch_Information_Example_VBNET.htm)
- [Get Solid-fill Hatch Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid-fill_Hatch_Information_Example_VB6.htm)
- [Get Solid-fill Hatch Information (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid-fill_Hatch_Information_Example_CSharp.htm)

## See Also

- `IView.GetSolidHatchInfo`
- `IView.IGetSolidHatchInfo`
- `ISketch.GetSketchHatches`
