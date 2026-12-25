---
type: method
interface: ISldWorks
member: GetEnvironment
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.GetEnvironment

Gets the IEnvironment object.

## Signature

```csharp
System.Object GetEnvironment()
```

## Return Value

IEnvironment object

## Remarks

All numeric values returned from the IEnvironment object are relative to a unit text height of 1.0.; i.e., if a symbol has a text height of 0.15, then multiply the numeric values returned by 0.15.

## Examples

- [Analyze Text and Geometry in GTol Symbol (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Analyze_Text_and_Geometry_in_GTol_Flat_Symbol_Example_CSharp.htm)
- [Analyze Text and Geometry in GTol Symbol (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Analyze_Text_and_Geometry_in_GTol_Flat_Symbol_Example_VBNET.htm)
- [Analyze Text and Geometry in GTol Symbol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Analyze_Text_and_Geometry_in_GTol_Flat_Symbol_Example_VB.htm)

## See Also

- `ISldWorks.IGetEnvironment`
