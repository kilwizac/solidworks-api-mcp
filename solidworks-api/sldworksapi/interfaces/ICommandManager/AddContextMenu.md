---
type: method
interface: ICommandManager
member: AddContextMenu
returns: CommandGroup
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
---

# ICommandManager.AddContextMenu

Adds a new context-sensitive menu to the CommandManager.

## Signature

```csharp
CommandGroup AddContextMenu(System.Int32 UserID, System.String Title)
```

## Parameters

- `UserID` (System.Int32): User-defined ID for this context-sensitive menu
- `Title` (System.String): Name of the context-sensitive menu to add to the CommandManager

## Return Value

Pointer to ICommandGroup object

## Remarks

A context-sensitive menu is a pop-up menu that is displayed when a user right-clicks a selectable object type defined by ICommandGroup::SelectType and, if the object type is a custom feature, ICommandGroup::CustomNames.

You can turn off all menus or all toolbars for a CommandGroup. See ICommandGroup::HasMenu and ICommandGroup::HasToolbar for details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `ICommandGroup.Name`
- `ICommandGroup.SelectType`
- `ICommandManager.RemoveCommandGroup`
