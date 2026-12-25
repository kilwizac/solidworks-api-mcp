---
type: property
interface: IFaceHatch
member: Color
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, geometry]
readonly: false
---

# IFaceHatch.Color

Gets the color of the face hatch.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 Color {get; set;}
```

## Return Value

COLORREF value for the color used for this face hatch

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Crosshatches on View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Crosshatches_on_View_Example_VB.htm)
- [Get Face Hatch Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Face_Hatch_Data_Example_CSharp.htm)
- [Get Face Hatch Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Face_Hatch_Data_Example_VBNET.htm)
- [Get Face Hatch Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Face_Hatch_Data_Example_VB.htm)
