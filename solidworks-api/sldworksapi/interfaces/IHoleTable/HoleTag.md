---
type: property
interface: IHoleTable
member: HoleTag
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings]
readonly: false
---

# IHoleTable.HoleTag

Gets or sets the name of the specified tag in a hole table.

## Signature

```csharp
System.String HoleTag(System.Int32 Row) {get; set;}
```

## Parameters

- `Row` (System.Int32): 0-based index of the row in which you want to change the name of the tag

## Return Value

Tag name

## Remarks

IHoleTable::CombineTags must be false for IHoleTable::HoleTag to work.

If you plan on changing many hole tags, then consider setting IHoleTable::EnableUpdate to false to avoid a possible degradation in performance. After changing all of the hole tags, set IHoleTable::EnableUpdate to true to update the hole table and model view.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Change Tags in Hole Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Tags_in_Hole_Table_Example_VBNET.htm)
- [Change Tags in Hole Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Tags_in_Hole_Table_Example_VB.htm)
- [Change Tags in Hole Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Tags_in_Hole_Table_Example_CSharp.htm)

## See Also

- `IHoleTable.HoleTagsVisible`
- `IHoleTable.TagStyle`
