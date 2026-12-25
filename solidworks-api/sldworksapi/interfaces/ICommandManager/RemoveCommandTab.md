---
type: method
interface: ICommandManager
member: RemoveCommandTab
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandManager.RemoveCommandTab

Removes the specified CommandManager tab, including its tab boxes and buttons, from the CommandManager.

## Signature

```csharp
System.Boolean RemoveCommandTab(CommandTab TabToRemove)
```

## Parameters

- `TabToRemove` (CommandTab): CommandManager tab, including its tab boxes and buttons, to remove

## Return Value

True if the CommandManager tab is removed, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICommandManager.AddCommandTab`
- `ICommandManager.CommandTabs`
- `ICommandManager.GetCommandTab`
- `ICommandManager.GetCommandTabCount`
- `ICommandManager.IGetCommandTabs`
