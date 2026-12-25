---
type: method
interface: ICommandManager
member: GetFlyoutGroup
returns: FlyoutGroup
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# ICommandManager.GetFlyoutGroup

Gets the flyout with the specified ID.

## Signature

```csharp
FlyoutGroup GetFlyoutGroup(System.Int32 UserID)
```

## Parameters

- `UserID` (System.Int32): User-defined ID for the flyout

## Return Value

IFlyoutGroup

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)

## See Also

- `ICommandManager.CreateFlyoutGroup`
- `ICommandManager.GetFlyoutGroups`
- `ICommandManager.RemoveFlyoutGroup`
- `ICommandManager.NumberOfFlyoutGroups`
