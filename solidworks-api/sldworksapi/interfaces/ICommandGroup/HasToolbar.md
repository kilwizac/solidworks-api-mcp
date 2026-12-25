---
type: property
interface: ICommandGroup
member: HasToolbar
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# ICommandGroup.HasToolbar

Gets or sets whether this CommandGroup has a toolbar.

## Signature

```csharp
System.Boolean HasToolbar {get; set;}
```

## Return Value

True if this CommandGroup has a toolbar, false if not (see Remarks)

## Remarks

By default, this CommandGroup has a toolbar.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)
- [Create Submenus in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Submenus_in_the_CommandManager_Example_CSharp.htm)

## See Also

- `ICommandGroup.HasMenu`
- `ICommandGroup.SetToolbarVisibility`
- `ICommandGroup.DockingState`
