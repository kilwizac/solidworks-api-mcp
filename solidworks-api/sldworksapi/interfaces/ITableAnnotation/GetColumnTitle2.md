---
type: method
interface: ITableAnnotation
member: GetColumnTitle2
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# ITableAnnotation.GetColumnTitle2

Gets the title of the specified column.

## Signature

```csharp
System.String GetColumnTitle2(System.Int32 Index, System.Boolean IncludeHidden)
```

## Parameters

- `Index` (System.Int32): 0-based index indicating the column
- `IncludeHidden` (System.Boolean): True to get the title of the hidden column, false to not

## Return Value

Column title

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Export BOMs to XML (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOMs_to_XML_Example_VB.htm)
- [Export BOMs to XML (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOMs_to_XML_Example_VBNET.htm)
- [Export BOMs to XML (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOMs_to_XML_Example_CSharp.htm)

## See Also

- `ITableAnnotation.SetColumnTitle2`
