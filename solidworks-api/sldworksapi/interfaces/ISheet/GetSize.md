---
type: method
interface: ISheet
member: GetSize
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [drawings]
---

# ISheet.GetSize

Gets the size of the sheet and the corresponding standard sheet size.

## Signature

```csharp
System.Int32 GetSize(ref System.Double Width, ref System.Double Height)
```

The help page gives `Height` and `Width` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Width` (System.Double): Width of sheet
- `Height` (System.Double): Height of sheet

## Return Value

Paper size as defined in swDwgPaperSizes_e

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get the Number of Lines Flat-pattern Drawing View's Boundary-box Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Lines_Flat-pattern_Drawing_View_Boundary-box_Sketch_Example_CSharp.htm)
- [Get the Number of Lines Flat-pattern Drawing View's Boundary-box Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Lines_Flat-pattern_Drawing_View_Boundary-box_Sketch_Example_VBNET.htm)
- [Get the Number of Lines Flat-pattern Drawing View's Boundary-box Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Lines_Flat-pattern_Drawing_View_Boundary-box_Sketch_Example_VB.htm)

## See Also

- `ISheet.GetProperties`
- `ISheet.IGetProperties`
- `ISheet.SetProperties`
- `ISheet.SetSize`
- `ISheet.IPageSetup`
- `ISheet.PageSetup`
