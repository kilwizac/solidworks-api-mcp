---
type: property
interface: IHoleTable
member: EnableUpdate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings]
readonly: false
---

# IHoleTable.EnableUpdate

Gets or sets whether to update hole table and graphics after changing hole tags.

## Signature

```csharp
System.Boolean EnableUpdate {get; set;}
```

## Return Value

True updates the hole table and model view, false does not

## Remarks

If you plan on changing many hole tags, then consider setting this property to false to avoid a possible degradation in performance. After changing all of the hole tags, set this property to true to update the hole table and model view.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Change Tags in Hole Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Tags_in_Hole_Table_Example_VBNET.htm)
- [Change Tags in Hole Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Tags_in_Hole_Table_Example_VB.htm)

## See Also

- `IHoleTable.HoleTagsVisible`
- `IHoleTable.TagStyle`
- `IHoleTable.HoleTag`
