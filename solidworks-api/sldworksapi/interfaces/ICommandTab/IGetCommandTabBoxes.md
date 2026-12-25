---
type: method
interface: ICommandTab
member: IGetCommandTabBoxes
returns: CommandTabBox
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandTab.IGetCommandTabBoxes

Gets the CommandManager tab boxes on this CommandManager tab.

## Signature

```csharp
CommandTabBox IGetCommandTabBoxes(System.Int32 TabBoxCount)
```

## Parameters

- `TabBoxCount` (System.Int32): Number of CommandManager tab boxes on this CommandManager tab

## Return Value

- in-process, unmanaged C++: Pointer to an array of CommandManager tab boxes on this CommandManager tab

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ICommandTab::GetCommandTabBoxCount before calling this method to get the value of TabBoxCount.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICommandTab.AddCommandTabBox`
- `ICommandTab.CommandTabBoxes`
- `ICommandTab.RemoveCommandTabBox`
