---
type: property
interface: IView
member: ScaleHatchPattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings, ui]
readonly: false
---

# IView.ScaleHatchPattern

Gets or sets whether to scale the hatch pattern to the drawing view.

## Signature

```csharp
System.Boolean ScaleHatchPattern {get; set;}
```

## Return Value

True to scale the hatch pattern to the drawing view, false to not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Area Hatch Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Area_Hatch_Data_Example_CSharp.htm)
- [Get Area Hatch Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Area_Hatch_Data_Example_VBNET.htm)
- [Get Area Hatch Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Area_Hatch_Data_Example_VB.htm)

## See Also

- `IView.GetFaceHatchCount`
- `IView.GetFaceHatches`
- `IModelDoc2.InsertHatchedFace`
