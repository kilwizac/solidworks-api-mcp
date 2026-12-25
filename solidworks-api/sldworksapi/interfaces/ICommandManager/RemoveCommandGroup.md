---
type: method
interface: ICommandManager
member: RemoveCommandGroup
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [ui]
---

# ICommandManager.RemoveCommandGroup

Obsolete. Superseded by ICommandManager::RemoveCommandGroup2.

## Signature

```csharp
System.Boolean RemoveCommandGroup(System.Int32 UserID)
```

## Parameters

- `UserID` (System.Int32): User-defined ID for this CommandGroup

## Return Value

True if the CommandGroup is removed, false if not

## Remarks

This method removes CommandGroups created using ICommandManager::AddContextMenu and ICommandManager::CreateCommandGroup.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `ICommandManager.GetCommandGroup`
- `ICommandManager.GetGroups`
- `ICommandManager.IGetGroups`
- `ICommandManager.NumberOfGroups`
