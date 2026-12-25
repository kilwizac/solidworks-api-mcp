---
type: method
interface: IBomTableAnnotation
member: GetModelPathNamesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP1
categories: [dimensions]
---

# IBomTableAnnotation.GetModelPathNamesCount

Gets the number of model pathnames in the specified row of this BOM table annotation.

## Signature

```csharp
System.Int32 GetModelPathNamesCount(System.Int32 RowIndex)
```

## Parameters

- `RowIndex` (System.Int32): Row in the BOM table; 0-based index

## Return Value

Number of model pathnames in the specified row

## Remarks

Call this method before calling IBomTableAnnotation::IGetModelPathNames to determine the size of the array for that method.

## Availability

SOLIDWORKS 2011 SP01, Revision Number 19.1

## Examples

- [Get Model Pathnames in BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Path_Names_in_BOM_Table_Example_CSharp.htm)
- [Get Model Pathnames in BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Path_Names_in_BOM_Table_Example_VBNET.htm)
- [Get Model Pathnames in BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Model_Path_Names_in_BOM_Table_Example_VB.htm)

## See Also

- `IBomTableAnnotation.GetModelPathNames`
