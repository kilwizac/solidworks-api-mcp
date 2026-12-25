---
type: method
interface: ICommandManager
member: GetCommandGroup
returns: CommandGroup
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
---

# ICommandManager.GetCommandGroup

Gets the CommandGroup using the specified ID.

## Signature

```csharp
CommandGroup GetCommandGroup(System.Int32 UserID)
```

## Parameters

- `UserID` (System.Int32): User-defined ID for this CommandGroup

## Return Value

Pointer to ICommandGroup object

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `ICommandManager.GetGroups`
- `ICommandManager.IGetGroups`
- `ICommandManager.RemoveCommandGroup`
- `ICommandManager.NumberOfGroups`
