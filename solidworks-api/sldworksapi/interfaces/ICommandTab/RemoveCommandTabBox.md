---
type: method
interface: ICommandTab
member: RemoveCommandTabBox
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandTab.RemoveCommandTabBox

Removes the specified tab box and its buttons from this CommandManager tab.

## Signature

```csharp
void RemoveCommandTabBox(CommandTabBox CommandTabBox)
```

## Parameters

- `CommandTabBox` (CommandTabBox): CommandManager tab box and its buttons to remove

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICommandTab.AddCommandTabBox`
- `ICommandTab.CommandTabBoxes`
- `ICommandTab.GetCommandTabBoxCount`
- `ICommandTab.IGetCommandTabBoxes`
