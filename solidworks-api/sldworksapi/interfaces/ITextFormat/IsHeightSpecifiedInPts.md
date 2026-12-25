---
type: method
interface: ITextFormat
member: IsHeightSpecifiedInPts
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# ITextFormat.IsHeightSpecifiedInPts

Gets whether the character height is in points or system units.

## Signature

```csharp
System.Boolean IsHeightSpecifiedInPts()
```

## Return Value

True if the character height is in points, false if it is in system units

## Remarks

| If the font height was set using... | Then this method returns... |
|---|---|
| ITextFormat::CharHeight | False |
| ITextFormat::CharHeightInPts | True |

## Examples

- [Get All Elements in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Elements_of_Sketch_Example_VB.htm)
- [Get Note Text Formatting Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Note_Text_Formatting_Properties_Example_VB.htm)
- [Get Arrow in Projected View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Arrow_in_Projected_View_Example_CSharp.htm)
- [Get Arrow in Projected View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Arrow_in_Projected_View_Example_VBNET.htm)
- [Get Arrow in Projected View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Arrow_in_Projected_View_Example_VB.htm)
