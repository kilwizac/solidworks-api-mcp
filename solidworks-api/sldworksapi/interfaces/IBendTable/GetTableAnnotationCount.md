---
type: method
interface: IBendTable
member: GetTableAnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions, drawings]
---

# IBendTable.GetTableAnnotationCount

Gets the number of bend table annotations.

## Signature

```csharp
System.Int32 GetTableAnnotationCount()
```

## Return Value

Number of bend table annotations (see Remarks)

## Remarks

There is usually only one annotation for each bend table. If a bend table is split, there are two annotations associated with it.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Bend Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Bend_Table_Example_VB.htm)
- [Insert Bend Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Bend_Table_Example_VBNET.htm)
- [Insert Bend Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Bend_Table_Example_CSharp.htm)

## See Also

- `IBendTable.GetTableAnnotations`
- `IBendTable.IGetTableAnnotations`
