---
type: property
interface: ITableAnnotation
member: Title
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
readonly: false
---

# ITableAnnotation.Title

Gets or sets the title for this table.

## Signature

```csharp
System.String Title {get; set;}
```

## Return Value

Text for title of table

## Remarks

You can set the title of the table even if the title is not currently visible. See ITableAnnotation::TitleVisible for details.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Components for Each BOM Table Row (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_VB.htm)
- [Export BOMs to XML (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOMs_to_XML_Example_CSharp.htm)
- [Export BOMs to XML (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOMs_to_XML_Example_VBNET.htm)
- [Export BOMs to XML (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOMs_to_XML_Example_VB.htm)
