---
type: method
interface: ICommandManager
member: IGetGroups
returns: System.IntPtr
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
---

# ICommandManager.IGetGroups

Gets the CommandGroups in the CommandManager.

## Signature

```csharp
System.IntPtr IGetGroups(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of CommandGroups in this CommandManager

## Return Value

- in-process, unmanaged C++: Pointer to an array of ICommandGroup objects in the CommandManager

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ICommandManager::NumberOfGroups to determine the size of the array.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `ICommandManager.GetGroups`
- `ICommandManager.GetCommandGroup`
- `ICommandManager.RemoveCommandGroup`
- `ICommandManager.NumberOfGroups`
