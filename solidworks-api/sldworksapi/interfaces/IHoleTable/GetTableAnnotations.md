---
type: method
interface: IHoleTable
member: GetTableAnnotations
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, drawings]
---

# IHoleTable.GetTableAnnotations

Gets the hole table annotations for this hole table feature.

## Signature

```csharp
System.Object GetTableAnnotations()
```

## Return Value

Array of IHoleTableAnnotation objects for this hole table feature

## Remarks

Because many of the ITableAnnotation APIs apply to all parts of a table annotation that has been split, you might not want all of the table annotations when just one table annotation would be sufficient.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Hide or Show First Column in Hole Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_or_Show_First_Column_in_Hole_Table_Example_VBNET.htm)
- [Hide or Show First Column in Hole Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_or_Show_First_Column_in_Hole_Table_Example_VB.htm)
- [Hide or Show First Column in Hole Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_or_Show_First_Column_in_Hole_Table_Example_CSharp.htm)

## See Also

- `IHoleTable.GetTableAnnotationCount`
- `IHoleTable.IGetTableAnnotations`
