---
type: method
interface: IBomTableAnnotation
member: GetComponentsCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP3
categories: [dimensions]
---

# IBomTableAnnotation.GetComponentsCount2

Gets the number of components, the item number, and the part number in the specified row for the specified configuration in this BOM table annotation.

## Signature

```csharp
System.Int32 GetComponentsCount2(System.Int32 RowIndex, System.String Configuration, out System.String ItemNumber, out System.String PartNumber)
```

## Parameters

- `RowIndex` (System.Int32): Row in the BOM table where to get the number of components; 0-based index
- `Configuration` (System.String): Configuration for which to count components in top-level only BOMs; specify an empty string for parts only and indented BOMs
- `ItemNumber` (System.String): Item number of the specified row
- `PartNumber` (System.String): Part number of the specified row

## Return Value

Number of components in the specified row for the specified configuration

## Remarks

Call this method before calling IBomTableAnnotation::IGetComponents2 to determine the size of the array for that method.

## Availability

SOLIDWORKS 2011 SP03, Revision Number 19.3

## Examples

- [Get Components in Each BOM Table Row (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_VB.htm)
- [Get Components in Each BOM Table Row (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_Example_VBNET.htm)
- [Get Components in Each BOM Table Row (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Each_BOM_Table_Row_Example_CSharp.htm)

## See Also

- `IBomTableAnnotation.GetComponents2`
