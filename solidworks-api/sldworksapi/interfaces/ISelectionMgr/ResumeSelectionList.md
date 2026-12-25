---
type: method
interface: ISelectionMgr
member: ResumeSelectionList
returns: void
docset: sldworksapi
deprecated: true
since_version: 2012 SP0
categories: [documents, selections]
---

# ISelectionMgr.ResumeSelectionList

Obsolete. Superseded by ISelectionMgr::ResumeSelectionList2.

## Signature

```csharp
void ResumeSelectionList()
```

## Remarks

To add objects to a selection list without preselecting the objects in the user interface:
1. Call ISelectionMgr::SuspendSelectionList to suspend the current selection list, preserving its contents and starting a new selection list.
2. To populate a new selection list, call ISelectionMgr::AddSelectionListObject or ISelectionMgr::AddSelectionListObjects.
   NOTE: To add objects in a selection set in a new selection list, call ISelectionSet::Select.
3. Process the objects in the new selection list.
4. Call ISelectionMgr::ResumeSelectionList to reinstate the suspended selection list.

To programmatically preselect objects in the user interface and add them to a selection list, use IModelDocExtension::SelectByID2.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Objects in Selection List (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Objects_in_Selection_Set_Example_CSharp.htm)
- [Get Objects in Selection List (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Objects_in_Selection_Set_Example_VBNET.htm)
- [Get Objects in Selection List (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Objects_in_Selection_Set_Example_VB.htm)
