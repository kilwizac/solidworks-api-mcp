---
type: method
interface: IBomTableAnnotation
member: GetComponents2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP3
categories: [dimensions]
---

# IBomTableAnnotation.GetComponents2

Gets the components in the specified row for the specified configuration in this BOM table annotation.

## Signature

```csharp
System.Object GetComponents2(System.Int32 RowIndex, System.String Configuration)
```

## Parameters

- `RowIndex` (System.Int32): Row in the BOM table where to get the components; 0-based index
- `Configuration` (System.String): Configuration for which to get components in top-level only BOMs; specify an empty string for parts only and indented BOMs

## Return Value

Array of components in the specified row for the specified configuration

## Availability

SOLIDWORKS 2011 SP03, Revision Number 19.3

## Examples

- [Get Components in Each BOM Table Row (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_VB.htm)
- [Get Components in Each BOM Table Row (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_Example_VBNET.htm)
- [Get Components in Each BOM Table Row (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_Example_CSharp.htm)

## See Also

- `IBomTableAnnotation.GetComponentsCount2`
- `IBomTableAnnotation.IGetComponents2`
