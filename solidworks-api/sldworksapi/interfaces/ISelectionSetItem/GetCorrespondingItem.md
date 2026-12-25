---
type: method
interface: ISelectionSetItem
member: GetCorrespondingItem
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [selections, ui]
---

# ISelectionSetItem.GetCorrespondingItem

Gets the Dispatch object for this selection set item.

## Signature

```csharp
System.Object GetCorrespondingItem()
```

## Return Value

Pointer to the Dispatch object for this selection set item (see Remarks)

## Remarks

You can use this method to:
- pass the Dispatch object to ISelectionMgr::AddSelectionListObject or ISelectionMgr::AddSelectionListObjects.
- typecast each element in an array containing selection set item types. See the examples.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Dispatch Objects for Selection Set Items (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dispatch_Objects_for_Selection_Set_Items_Example_CSharp.htm)
- [Get Dispatch Objects for Selection Set Items (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dispatch_Objects_for_Selection_Set_Items_Example_VBNET.htm)
- [Get Dispatch Objects for Selection Set Items (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dispatch_Objects_for_Selection_Set_Items_Example_VB.htm)
