---
type: method
interface: ICommandTabBox
member: RemoveCommands
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandTabBox.RemoveCommands

Removes the specified buttons from this CommandManager tab box.

## Signature

```csharp
System.Boolean RemoveCommands(System.Object CommandIDs)
```

## Parameters

- `CommandIDs` (System.Object): Array of command IDs for the buttons you want removed from this CommandManager tab box (see Remarks)

## Return Value

True if the specified buttons are removed, false if not

## Remarks

You can get the CommandID values using ICommandGroup::CommandID or ICommandGroup::ToolbarId after calling ICommandGroup::Activate.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICommandTabBox.IRemoveCommands`
