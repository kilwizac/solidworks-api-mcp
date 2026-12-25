---
type: method
interface: ISketchRegion
member: Select2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [selections, sketches]
---

# ISketchRegion.Select2

Selects the sketch region and marks it.

## Signature

```csharp
System.Boolean Select2(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True to append this selection to the selection list, false to replace the selection list with this selection
- `Data` (SelectData): ISelectData object

## Return Value

True if the sketch region is selected, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Sketch Regions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_VB.htm)
- [Get Sketch Regions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_VBNET.htm)
- [Get Sketch Regions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_CSharp.htm)

## See Also

- `ISketchRegion.DeSelect`
