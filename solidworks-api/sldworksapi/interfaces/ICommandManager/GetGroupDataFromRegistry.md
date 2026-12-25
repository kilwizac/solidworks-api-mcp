---
type: method
interface: ICommandManager
member: GetGroupDataFromRegistry
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# ICommandManager.GetGroupDataFromRegistry

Gets the command IDs of the given command group from the registry.

## Signature

```csharp
System.Boolean GetGroupDataFromRegistry(System.Int32 UserGroupId, out System.Object UserIDs)
```

## Parameters

- `UserGroupId` (System.Int32): User-defined ID of a command group
- `UserIDs` (System.Object): Array of command IDs for the given command group

## Return Value

True if successful, false if not

## Remarks

Call this API before calling ICommandManager::CreateCommandGroup2. The array of command IDs returned by this method helps you decide how to set the IgnorePreviousVersion parameter of ICommandManager::CreateCommandGroup2.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)
- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)

## See Also

- `ICommandManager.IGetGroupDataFromRegistry`
