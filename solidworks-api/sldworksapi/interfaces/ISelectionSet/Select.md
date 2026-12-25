---
type: method
interface: ISelectionSet
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [selections, ui]
---

# ISelectionSet.Select

Selects all of the objects in this selection set.

## Signature

```csharp
System.Boolean Select()
```

## Return Value

True if all of the objects in this selection set are selected, false if not (see Remarks)

## Remarks

To use this method:
1. Call ISelectionMgr::SuspendSelectionList to suspend the current selection list, preserving its contents and starting a new selection list.
2. Call ISelectionSet::Select to add the objects in the selection set to the new selection list.
3. Process the objects in the new selection list.
4. Call ISelectionMgr::ResumeSelectionList to reinstate the suspended selection list.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get Objects in Selection Set (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Objects_in_Selection_Set_Example_CSharp.htm)
- [Get Objects in Selection Set (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Objects_in_Selection_Set_Example_VBNET.htm)
- [Get Objects in Selection Set (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Objects_in_Selection_Set_Example_VB.htm)
