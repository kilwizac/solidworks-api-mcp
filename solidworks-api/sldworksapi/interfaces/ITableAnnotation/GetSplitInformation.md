---
type: method
interface: ITableAnnotation
member: GetSplitInformation
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.GetSplitInformation

Gets information about any splits in this table.

## Signature

```csharp
System.Int32 GetSplitInformation(ref System.Int32 Index, ref System.Int32 Count, ref System.Int32 RangeStart, ref System.Int32 RangeEnd)
```

The help page gives `Count`, `Index`, `RangeEnd` and `RangeStart` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Index` (System.Int32): Piece of the table that this is
- `Count` (System.Int32): Piece of the table that this is
- `RangeStart` (System.Int32): Beginning row for this piece of the table
- `RangeEnd` (System.Int32): Ending row for this piece of the table

## Return Value

Direction in which the table was split as defined by swTableSplitDirection_e

## Remarks

A table split is a table divided into multiple tables, also called pieces.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Export BOMs to XML (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOMs_to_XML_Example_CSharp.htm)
- [Export BOMs to XML (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOMs_to_XML_Example_VBNET.htm)
- [Export BOMs to XML (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOMs_to_XML_Example_VB.htm)

## See Also

- `ITableAnnotation.Split`
- `ITableAnnotation.HorizontalAutoSplit`
- `ITableAnnotation.StopAutoSplitting`
