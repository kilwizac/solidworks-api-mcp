---
type: property
interface: IDesignTable
member: Worksheet
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents]
readonly: true
---

# IDesignTable.Worksheet

Gets the Microsoft Excel worksheet for this design table.

## Signature

```csharp
System.Object Worksheet {get;}
```

## Return Value

Microsoft Excel worksheet for this design table

## Remarks

Before you can call this method, you must call IDesignTable::Attach.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Microsoft Excel Design Table Worksheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Excel_Design_Table_Worksheet_Example_VB.htm)

## See Also

- `IDesignTable.FileName`
- `IDesignTable.SaveAsExcelFile`
- `IDesignTable.Detach`
- `IDesignTable.SourceType`
