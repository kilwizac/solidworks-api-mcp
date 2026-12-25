---
type: property
interface: IPunchTable
member: ShowUnits
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
readonly: false
---

# IPunchTable.ShowUnits

Gets or sets whether to show dual dimension units in this punch table.

## Signature

```csharp
System.Boolean ShowUnits {get; set;}
```

## Return Value

True to display dual dimension units in the punch table, false to not; valid only if IPunchTable::DualDimensions is true

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Punch Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VB.htm)
- [Insert Punch Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VBNET.htm)
- [Insert Punch Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_CSharp.htm)
