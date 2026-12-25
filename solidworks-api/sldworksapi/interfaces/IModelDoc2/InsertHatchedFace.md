---
type: method
interface: IModelDoc2
member: InsertHatchedFace
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, geometry, ui]
---

# IModelDoc2.InsertHatchedFace

Hatches the selected faces or closed sketch segments in a drawing.

## Signature

```csharp
void InsertHatchedFace()
```

## Remarks

This method supports hatching of drawings only; it does not support hatching of parts or assemblies.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert Hatch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Hatch_Example_VB.htm)
- [Get Area Hatch Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Area_Hatch_Data_Example_VB.htm)
- [Get Area Hatch Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Area_Hatch_Data_Example_VBNET.htm)
- [Get Area Hatch Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Area_Hatch_Data_Example_CSharp.htm)

## See Also

- `IView.GetFaceHatchCount`
- `IView.GetFaceHatches`
- `IView.IGetFaceHatches`
- `IView.ScaleHatchPattern`
- `IFaceHatch`
- `ISketchManager.CreateRegionHatch`
- `ISketchManager.CreateBoundaryHatch`
