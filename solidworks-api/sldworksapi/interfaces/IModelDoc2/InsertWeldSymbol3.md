---
type: method
interface: IModelDoc2
member: InsertWeldSymbol3
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertWeldSymbol3

Inserts a weld symbol into the model.

## Signature

```csharp
System.Object InsertWeldSymbol3()
```

## Return Value

Newly created weld symbol

## Remarks

To use this method, insert the weld symbol into the model and then manipulate the properties and methods on the IWeldSymbol object.

A list of weld symbol names can be found in C:\ProgramData\SolidWorks\SolidWorks 20nn\lang\english\gtol.sym. The currently supported list of ISO weld symbols is:
- BUTT
- BUSQ
- BUSV
- BUSB
- BUSVBR
- BUSBR
- BUSU
- BUSJ
- BACK
- FILL
- PLUG
- SPOT
- SEAM
- SEAMC
- JSPT
- JSM

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert Weld Symbol Example (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weld_Symbol_Example_VB.htm)
- [Insert Weld Symbol Example (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weld_Symbol_Example_VBNET.htm)
- [Insert Weld Symbol Example (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weld_Symbol_Example_CSharp.htm)
