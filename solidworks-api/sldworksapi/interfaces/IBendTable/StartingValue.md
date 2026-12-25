---
type: property
interface: IBendTable
member: StartingValue
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
readonly: false
---

# IBendTable.StartingValue

Gets and sets the starting datum tag for this bend table.

## Signature

```csharp
System.String StartingValue {get; set;}
```

## Return Value

Starting datum tag (see Remarks)

## Remarks

This property returns:
- Letter from A to Z, if IBendTable::TagStyle is set to swBendTableTagStyle_e.swBendTable_AlphaNumericTags.
- Positive integer, if IBendTable::TagStyle is set to swBendTableTagStyle_e.swBendTable_NumericTags.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Bend Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Bend_Table_Example_CSharp.htm)
- [Insert Bend Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Bend_Table_Example_VBNET.htm)
- [Insert Bend Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Bend_Table_Example_VB.htm)
