---
type: method
interface: IComponent2
member: Select4
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, selections]
---

# IComponent2.Select4

Selects this component.

## Signature

```csharp
System.Boolean Select4(System.Boolean Append, SelectData Data, System.Boolean ShowPopup)
```

## Parameters

- `Append` (System.Boolean): True appends the selection to the selection list, false replaces the selection list
- `Data` (SelectData): Pointer to the ISelectData object
- `ShowPopup` (System.Boolean): True to show shortcut menu, false to not

## Return Value

True if the component is selected, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17

## Examples

- [Fire Notifications When Renaming Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Components_Example_CSharp.htm)
- [Fire Notifications When Renaming Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Components_Example_VBNET.htm)
- [Fire Notifications When Renaming Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Components_Example_VB.htm)

## See Also

- `ISelectionMgr.GetSelectedObjectsComponent3`
- `IModelDocExtension.SelectAll`
- `IComponent2.DeSelect`
