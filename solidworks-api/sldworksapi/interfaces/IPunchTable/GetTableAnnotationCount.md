---
type: method
interface: IPunchTable
member: GetTableAnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions, drawings]
---

# IPunchTable.GetTableAnnotationCount

Gets the number of punch table annotations for this punch table.

## Signature

```csharp
System.Int32 GetTableAnnotationCount()
```

## Return Value

Number of punch table annotations for this punch table (see Remarks)

## Remarks

Normally there is one punch table annotation per punch table feature. Split tables have two separate table annotations.

Call this method before calling IPunchTable::IGetTableAnnotations to get the total number of table annotations in the punch table, including split table annotations.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Punch Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_CSharp.htm)
- [Insert Punch Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VBNET.htm)
- [Insert Punch Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VB.htm)

## See Also

- `IPunchTable.GetTableAnnotations`
