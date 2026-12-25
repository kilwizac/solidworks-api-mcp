---
type: method
interface: ICommandManager
member: RemoveFlyoutGroup
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# ICommandManager.RemoveFlyoutGroup

Removes the specified flyout from the CommandManager.

## Signature

```csharp
System.Boolean RemoveFlyoutGroup(System.Int32 UserID)
```

## Parameters

- `UserID` (System.Int32): User-defined ID of the flyout to remove

## Return Value

True if removal successful, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)

## See Also

- `ICommandManager.CreateFlyoutGroup`
- `ICommandManager.GetFlyoutGroup`
- `ICommandManager.GetFlyoutGroups`
- `ICommandManager.NumberOfFlyoutGroups`
