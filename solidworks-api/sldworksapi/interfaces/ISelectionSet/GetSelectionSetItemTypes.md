---
type: method
interface: ISelectionSet
member: GetSelectionSetItemTypes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [selections, ui]
---

# ISelectionSet.GetSelectionSetItemTypes

Gets the types of entities in this selection set.

## Signature

```csharp
System.Object GetSelectionSetItemTypes()
```

## Return Value

Array of longs or integers of the types of entities in this selection set as defined in swSelectType_e (see Remarks)

## Remarks

The order of the array of the types of entities returned by this method matches the order of the array of selection set items returned by ISelectionSet::GetSelectionSetItems.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create and Delete Selection Sets (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Delete_Selection_Sets_Example_CSharp.htm)
- [Create and Delete Selection Sets (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Delete_Selection_Sets_Example_VBNET.htm)
- [Create and Delete Selection Sets (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Delete_Selection_Sets_Example_VB.htm)
- [Get Dispatch Objects for Selection Set Items (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dispatch_Objects_for_Selection_Set_Items_Example_CSharp.htm)
- [Get Dispatch Objects for Selection Set Items (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dispatch_Objects_for_Selection_Set_Items_Example_VBNET.htm)
- [Get Dispatch Objects for Selection Set Items (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dispatch_Objects_for_Selection_Set_Items_Example_VB.htm)

## See Also

- `ISelectionSetItem.GetCorrespondingItem`
