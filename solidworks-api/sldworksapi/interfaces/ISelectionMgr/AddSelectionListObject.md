---
type: method
interface: ISelectionMgr
member: AddSelectionListObject
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [documents, selections]
---

# ISelectionMgr.AddSelectionListObject

Adds the specified object to the selection list.

## Signature

```csharp
System.Boolean AddSelectionListObject(System.Object Object, System.Object SelectData)
```

## Parameters

- `Object` (System.Object): Object to add to the selection list (see Remarks)
- `SelectData` (System.Object): ISelectData

## Return Value

True if successful, false if not

## Remarks

Call ISelectionMgr::CreateSelectData to specify SelectData.

To add objects to a selection list without pre-selecting the objects in the user interface:
1. Call ISelectionMgr::SuspendSelectionList to suspend the current selection list, preserving its contents and starting a new selection list.
2. Call ISelectionMgr::AddSelectionListObject or ISelectionMgr::AddSelectionListObjects to populate the new selection list.
3. Process the objects in the new selection list.
4. Call ISelectionMgr::ResumeSelectionList to reinstate the suspended selection list.

To programmatically pre-select objects in the user interface and add them to a selection list, use IModelDocExtension::SelectByID2.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Insert Indent Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_CSharp.htm)
- [Insert Indent Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_VBNET.htm)
- [Insert Indent Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_VB.htm)

## See Also

- `ISelectionSetItem.GetCorrespondingItem`
