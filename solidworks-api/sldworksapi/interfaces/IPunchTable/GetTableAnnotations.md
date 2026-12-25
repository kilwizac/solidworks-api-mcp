---
type: method
interface: IPunchTable
member: GetTableAnnotations
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions, drawings]
---

# IPunchTable.GetTableAnnotations

Gets the punch table annotations for this punch table feature.

## Signature

```csharp
System.Object GetTableAnnotations()
```

## Return Value

Array of IPunchTableAnnotation objects for this punch table feature

## Remarks

This method gets all of the table annotations of a split table. Many of the ITableAnnotation methods and properties get table annotation information that is common to all table annotations. You should apply these ITableAnnotation methods and properties to only one of the split table annotations returned by this method. Otherwise, you will get redundant data.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Punch Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VB.htm)
- [Insert Punch Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VBNET.htm)
- [Insert Punch Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_CSharp.htm)

## See Also

- `IPunchTable.IGetTableAnnotations`
