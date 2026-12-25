---
type: method
interface: ISelectionMgr
member: ResumeSelectionList2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents, selections]
---

# ISelectionMgr.ResumeSelectionList2

Reinstates the previously suspended selection list.

## Signature

```csharp
void ResumeSelectionList2(System.Boolean Append)
```

## Parameters

- `Append` (System.Boolean): True to append the new selection list to the suspended selection list and resume the combined selection list, false to just resume the suspended selection list

## Remarks

To add objects to a selection list without pre-selecting the objects in the user interface:
1. Call ISelectionMgr::SuspendSelectionList to suspend the current selection list, preserving its contents and starting a new selection list.
2. To populate the new selection list, call ISelectionMgr::AddSelectionListObject, ISelectionMgr::AddSelectionListObjects, or IModelDocExtension::SelectByID2.
   NOTE: To add objects in a selection set to a new selection list, call ISelectionSet::Select.
3. Process the objects in the new selection list.
4. Call this method to reinstate the suspended selection list, setting Append to true to append the new selection list.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

- [Add Objects to Selection List (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Objects_to_Selection_List_Example_VB.htm)
- [Add Objects to Selection List (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Objects_to_Selection_List_Example_VBNET.htm)
- [Add Objects to Selection List (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Objects_to_Selection_List_Example_CSharp.htm)
