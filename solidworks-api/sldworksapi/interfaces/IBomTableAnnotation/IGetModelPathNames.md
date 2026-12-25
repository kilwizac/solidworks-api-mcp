---
type: method
interface: IBomTableAnnotation
member: IGetModelPathNames
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2011 SP1
categories: [dimensions]
---

# IBomTableAnnotation.IGetModelPathNames

Gets the full pathnames of all documents in the specified row of this BOM table annotation. Also gets the item and part numbers associated with the specified row.

## Signature

```csharp
System.String IGetModelPathNames(System.Int32 RowIndex, System.Int32 Count, out System.String ItemNumber, out System.String PartNumber)
```

## Parameters

- `RowIndex` (System.Int32): Row in the BOM table; 0-based index
- `Count` (System.Int32): Number of model pathnames
- `ItemNumber` (System.String): Item number for the specified BOM table row
- `PartNumber` (System.String): Part number for the specified BOM table row

## Return Value

- in-process, unmanaged C++: Pointer to an array of model pathnames in the specified row

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IBomTableAnnotation::GetModelPathNamesCount to get the value of Count.

## Availability

SOLIDWORKS 2011 SP01, Revision Number 19.1

## See Also

- `IBomTableAnnotation.GetModelPathNames`
