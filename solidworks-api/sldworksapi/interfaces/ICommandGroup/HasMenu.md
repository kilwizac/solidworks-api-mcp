---
type: property
interface: ICommandGroup
member: HasMenu
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# ICommandGroup.HasMenu

Gets or sets whether this CommandGroup has a menu.

## Signature

```csharp
System.Boolean HasMenu {get; set;}
```

## Return Value

True if this CommandGroup has a menu, false if not (see Remarks)

## Remarks

By default, this CommandGroup has a menu.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)
- [Create Submenus in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Submenus_in_the_CommandManager_Example_CSharp.htm)

## See Also

- `ICommandManager.AddContextMenu`
- `ICommandGroup.MenuPosition`
