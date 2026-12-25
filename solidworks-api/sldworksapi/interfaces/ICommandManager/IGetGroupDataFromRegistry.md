---
type: method
interface: ICommandManager
member: IGetGroupDataFromRegistry
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# ICommandManager.IGetGroupDataFromRegistry

Gets the command IDs of the given command group from the registry.

## Signature

```csharp
System.Boolean IGetGroupDataFromRegistry(System.Int32 UserGroupId, System.Int32 Count, out System.Int32 UserIDs)
```

## Parameters

- `UserGroupId` (System.Int32): User-defined ID of a command group
- `Count` (System.Int32): Number of command IDs in the given command group
- `UserIDs` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of integer IDs

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

True if successful, false if not

## Remarks

Before calling this method call ICommandManager::GetCommandIDsCount to populate Count.

Use this method to compare command group IDs obtained through the user interface with those stored in the registry.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `ICommandManager.GetGroupDataFromRegistry`
