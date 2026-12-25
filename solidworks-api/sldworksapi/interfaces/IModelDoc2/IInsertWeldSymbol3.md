---
type: method
interface: IModelDoc2
member: IInsertWeldSymbol3
returns: WeldSymbol
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IInsertWeldSymbol3

Inserts a weld symbol into the model.

## Signature

```csharp
WeldSymbol IInsertWeldSymbol3()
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

## See Also

- `IModelDoc2.InsertWeldSymbol3`
