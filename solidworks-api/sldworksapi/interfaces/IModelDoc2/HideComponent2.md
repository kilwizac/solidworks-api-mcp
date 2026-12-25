---
type: method
interface: IModelDoc2
member: HideComponent2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.HideComponent2

Hides the selected component.

## Signature

```csharp
void HideComponent2()
```

## Remarks

This method is only available for IDrawingDoc and IAssemblyDoc objects; it is not available for IPartDoc objects.

To show a selected component, call IModelDoc2::ShowComponent2.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Undo Hidden Component and Fire Post-Notify Event (VB60](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Hidden_Component_and_Fire_Undo_Post-Notify_Event_Example_VB.htm)
- [Undo Hidden Component and Fire Post-Notify Event (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Hidden_Component_and_Fire_Undo_Post-Notify_Event_Example_VBNET.htm)
- [Undo Hidden Component and Fire Post-Notify Event (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Hidden_Component_and_Fire_Undo_Post-Notify_Event_Example_CSharp.htm)

## See Also

- `IModelDoc2.ShowComponent2`
- `IModelDoc2.IsActive`
