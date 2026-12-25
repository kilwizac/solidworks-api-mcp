---
type: method
interface: IModelDoc2
member: EditDelete
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.EditDelete

Deletes the selected items.

## Signature

```csharp
void EditDelete()
```

## Remarks

Use IModelDocExtension::DeleteSelection2 to turn off prompting the user to confirm the deletion.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Undo Deleted Note and Fire Undo Post-Notify Event (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Deleted_Note_and_Fire_Undo_Post-Notify_Event_Example_VB.htm)
- [Undo Deleted Note and Fire Undo Post-Notify Event (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Deleted_Note_and_Fire_Undo_Post-Notify_Event_Example_VBNET.htm)
- [Undo Deleted Note and Fire Undo Post-Notify Event (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Deleted_Note_and_Fire_Undo_Post-Notify_Event_Example_CSharp.htm)

## See Also

- `IModelDoc2.EditCopy`
- `IModelDoc2.EditCut`
- `IModelDoc2.Paste`
- `IAssemblyDoc.DeleteSelections`
