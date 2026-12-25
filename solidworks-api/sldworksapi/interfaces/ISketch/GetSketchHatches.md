---
type: method
interface: ISketch
member: GetSketchHatches
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [sketches]
---

# ISketch.GetSketchHatches

Gets an array of sketch hatches that exist in this sketch.

## Signature

```csharp
System.Object GetSketchHatches()
```

## Return Value

Array of sketch hatches

## Remarks

For information about hatches:
- in drawing views, use IView::GetFaceHatchCount, IView::GetFaceHatches, and IView::IGetFaceHatches.
- detail, broken, or crop views, use IView::GetSolidHatchCount, IView::GetSolidHatchInfo, and IView::IGetSolidHatchInfo

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Get Area Hatch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Area_Hatch_Data_Example_VB.htm)
- [Get Hatching Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Hatching_Data_Example_VB.htm)
- [Insert Hatch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Hatch_Example_VB.htm)

## See Also

- `ISketch.IEnumSketchHatches`
