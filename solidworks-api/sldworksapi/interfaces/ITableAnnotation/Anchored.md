---
type: property
interface: ITableAnnotation
member: Anchored
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [dimensions]
readonly: false
---

# ITableAnnotation.Anchored

Gets or sets whether this table is attached to its anchor.

## Signature

```csharp
System.Boolean Anchored {get; set;}
```

## Return Value

True if the table is attached to the anchor, false if not

## Remarks

If setting this property to TRUE, then the table origin is snapped to the anchor point, according to the anchor type of this table. Use:
- ITableAnnotation::AnchorType to determine where the origin is on the table.
- IAnnotation::GetPosition to determine the position of the table.

If the drawing sheet format does not contain an anchor point for this type of table, then attempting to attach the table to the anchor point has no effect.

## Availability

SOLIDWORKS 2004 SP2, Revision Number 12.2

## Examples

- [Get and Set Table Anchor of Hole Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_CSharp.htm)
- [Get and Set Table Anchor of Hole Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_VBNET.htm)
- [Get and Set Table Anchor of Hole Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_VB.htm)

## See Also

- `IAnnotation.SetPosition`
- `ITableAnnotation.AnchorType`
