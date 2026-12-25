---
type: property
interface: ISheet
member: TableAnchor
returns: TableAnchor
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [drawings]
readonly: true
---

# ISheet.TableAnchor

Gets the specified table anchor.

## Signature

```csharp
TableAnchor TableAnchor(System.Int32 TableType) {get;}
```

## Parameters

- `TableType` (System.Int32): Table type as defined in swTableAnnotationType_e

## Return Value

Table anchor

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get and Set Table Anchor of Hole Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_CSharp.htm)
- [Get and Set Table Anchor of Hole Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_VBNET.htm)
- [Get and Set Table Anchor of Hole Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_VB.htm)

## See Also

- `ISheet.SetAsTableAnchor`
