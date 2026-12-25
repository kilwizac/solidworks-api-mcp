---
type: interface
interface: IEnvironment
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IEnvironment

Allows you to analyze the text and geometry used to create a geometric tolerance symbol.

## Remarks

This interface can be useful if you have a note that contains a geometric tolerance symbol and you want to translate that note.

You can find the file containing the list of supported geometric tolerance symbols and their abbreviations in C:\ProgramData\SolidWorks\SolidWorks 20nn\lang\english\gtol.sym.

NOTE: All numeric values returned from IEnvironment are relative to a unit text height of 1.0; i.e., if a geometric tolerance symbol has a text height of 0.15, then multiply the numeric values returned by 0.15.

## Examples

- [Analyze Text and Geometry in GTol Symbol (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Analyze_Text_and_Geometry_in_GTol_Flat_Symbol_Example_CSharp.htm)
- [Analyze Text and Geometry in GTol Symbol (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Analyze_Text_and_Geometry_in_GTol_Flat_Symbol_Example_VBNET.htm)
- [Analyze Text and Geometry in GTol Symbol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Analyze_Text_and_Geometry_in_GTol_Flat_Symbol_Example_VB.htm)

## Accessors

- `ISldWorks.GetEnvironment`
- `ISldWorks.IGetEnvironment`
