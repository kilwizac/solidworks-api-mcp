---
type: method
interface: IModelDocExtension
member: DeleteSelection2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP1
categories: [core, selections, ui]
---

# IModelDocExtension.DeleteSelection2

Deletes the selected items, with the option to delete absorbed features, child features, or both.

## Signature

```csharp
System.Boolean DeleteSelection2(System.Int32 DeleteOptions)
```

## Parameters

- `DeleteOptions` (System.Int32): Options as defined in swDeleteSelectionOptions_e

## Return Value

True if the selected item is deleted, false if not

## Remarks

This method does not ask the user to confirm the deletion.

## Availability

SOLIDWORKS 2006 SP1, Revision Number 14.1

## Examples

- [Create Extruded Thin Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extruded_Thin_Feature_Example_VB.htm)
- [Delete Selected Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Selected_Feature_Example_VB.htm)
- [Undo Feature and Fire Undo Post-Notify Event (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Feature_and_Fire_Undo_Post-Notify_Event_Example_VB.htm)
- [Undo Feature and Fire Undo Post Notify Event (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Feature_and_Fire_Undo_Post-Notify_Event_Example_VBNET.htm)
- [Undo Feature and Fire Undo Post-Notify Event (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Feature_and_Fire_Undo_Post-Notify_Event_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.DeleteSelections`
- `IModelDoc2.EditDelete`
