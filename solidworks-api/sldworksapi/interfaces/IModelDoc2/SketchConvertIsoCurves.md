---
type: method
interface: IModelDoc2
member: SketchConvertIsoCurves
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchConvertIsoCurves

Converts ISO-parametric curves on a selected surface into a sketch entity.

## Signature

```csharp
void SketchConvertIsoCurves(System.Double PercentRatio, System.Boolean VORuDir, System.Boolean DoConstrain, System.Boolean SkipHoles)
```

## Parameters

- `PercentRatio` (System.Double): Value for percent ratio
- `VORuDir` (System.Boolean): True for V direction, false for UDirection
- `DoConstrain` (System.Boolean): True if you want to constrain these new sketch entities, false if not
- `SkipHoles` (System.Boolean): True if you want to skip the holes in this surface, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Divide Surface into 3D Sketches (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Divide_Surface_into_3D_Sketches_Example_VB.htm)
- [Convert Curves into 3D Sketches (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Curves_into_3D_Sketches_Example_CSharp.htm)
- [Convert Curves into 3D Sketches (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Curves_into_3D_Sketches_Example_VBNET.htm)
- [Convert Curves into 3D Sketches (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Curves_into_3D_Sketches_Example_VB.htm)
