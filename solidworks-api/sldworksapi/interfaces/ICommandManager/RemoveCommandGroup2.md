---
type: method
interface: ICommandManager
member: RemoveCommandGroup2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# ICommandManager.RemoveCommandGroup2

Removes the specified CommandGroup from the CommandManager.

## Signature

```csharp
System.Int32 RemoveCommandGroup2(System.Int32 UserID, System.Boolean RuntimeOnly)
```

## Parameters

- `UserID` (System.Int32): User-defined ID of the CommandGroup to remove
- `RuntimeOnly` (System.Boolean): True to remove the CommandGroup, saving its toolbar information in the registry; false to remove both the CommandGroup and its toolbar information in the registry

## Return Value

Error code as defined in swRemoveCommandGroupErrors

## Remarks

This method removes CommandGroups created using ICommandManager::AddContextMenu and ICommandManager::CreateCommandGroup2.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0
