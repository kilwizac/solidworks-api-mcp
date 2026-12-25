---
type: method
interface: ISheet
member: SetSize
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [drawings]
---

# ISheet.SetSize

Sets the standard sheet size and the size of the sheet so that the drawing looks correct.

## Signature

```csharp
System.Boolean SetSize(System.Int32 Size, System.Double Width, System.Double Height)
```

## Parameters

- `Size` (System.Int32): Paper size as defined in swDwgPaperSizes_e
- `Width` (System.Double): Width of sheet
- `Height` (System.Double): Height of sheet

## Return Value

True if the size of the sheet is set, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)

## See Also

- `ISheet.GetSize`
- `ISheet.GetProperties`
- `ISheet.PageSetup`
- `ISheet.IPageSetup`
- `ISheet.SetProperties`
- `ISheet.IGetProperties`
