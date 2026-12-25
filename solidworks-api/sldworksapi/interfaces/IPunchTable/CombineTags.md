---
type: property
interface: IPunchTable
member: CombineTags
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
readonly: false
---

# IPunchTable.CombineTags

Gets or sets whether to combine tags for punches having the same Punch ID.

## Signature

```csharp
System.Boolean CombineTags {get; set;}
```

## Return Value

True to combine tags, false to not (see Remarks)

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [Insert Punch Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VB.htm)
- [Insert Punch Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VBNET.htm)
- [Insert Punch Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_CSharp.htm)

## See Also

- `IPunchTable.TagStyle`
- `IPunchTable.CombineSameSize`
