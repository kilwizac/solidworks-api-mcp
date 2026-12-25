---
type: method
interface: ICommandGroup
member: Activate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
---

# ICommandGroup.Activate

Activates the CommandGroup.

## Signature

```csharp
System.Boolean Activate()
```

## Return Value

True if the CommandGroup is activated, false if not

## Remarks

After completely creating a CommandGroup, use this method to activate it. You only need to activate the top-level group; you do not need to activate child groups.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)
- [Create Submenus in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Submenus_in_the_CommandManager_Example_CSharp.htm)

## See Also

- `ICommandGroup.MenuPosition`
