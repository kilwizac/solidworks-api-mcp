---
type: method
interface: ISketchContour
member: Select2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [selections, sketches]
---

# ISketchContour.Select2

Selects the sketch contour and marks it.

## Signature

```csharp
System.Boolean Select2(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends the selection to the selection list, false replaces the selection list with this selection
- `Data` (SelectData): ISelectData object

## Return Value

True if sketch contour selected, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Sketch Contours (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Contours_Example_VB.htm)
- [Get Sketch Contours (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Contours_Example_VBNET.htm)
- [Get Sketch Contours (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Contours_Example_CSharp.htm)
- [Get Corresponding Objects in Assembly Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Objects_in_Assembly_Component_Example_CSharp.htm)
- [Get Corresponding Objects in Assembly Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Objects_in_Assembly_Component_Example_VBNET.htm)
- [Get Corresponding Objects in Assembly Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Objects_in_Assembly_Component_Example_VB.htm)

## See Also

- `ISketchContour.DeSelect`
