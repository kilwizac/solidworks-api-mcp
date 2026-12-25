---
type: method
interface: IBomTableAnnotation
member: GetModelPathNames
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP1
categories: [dimensions]
---

# IBomTableAnnotation.GetModelPathNames

Gets the full pathnames of all documents in the specified row of this BOM table annotation. Also gets the item and part numbers associated with the specified row.

## Signature

```csharp
System.Object GetModelPathNames(System.Int32 RowIndex, out System.String ItemNumber, out System.String PartNumber)
```

## Parameters

- `RowIndex` (System.Int32): Row in the BOM table; 0-based index
- `ItemNumber` (System.String): Item number for the specified BOM table row
- `PartNumber` (System.String): Part number for the specified BOM table row

## Return Value

Array of full pathnames of the models in the specified BOM table row

## Availability

SOLIDWORKS 2011 SP01, Revision Number 19.1

## Examples

- [Get Model Pathnames in BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Path_Names_in_BOM_Table_Example_CSharp.htm)
- [Get Model Pathnames in BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Path_Names_in_BOM_Table_Example_VBNET.htm)
- [Get Model Pathnames in BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Path_Names_in_BOM_Table_Example_VB.htm)

## See Also

- `IBomTableAnnotation.IGetModelPathNames`
- `IBomTableAnnotation.GetModelPathNamesCount`
