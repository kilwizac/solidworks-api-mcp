---
type: method
interface: ICommandTabBox
member: IAddCommands
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandTabBox.IAddCommands

Adds buttons to this CommandManager tab box.

## Signature

```csharp
System.Boolean IAddCommands(System.Int32 CommandIDCount, ref System.Int32 CommandIDs, ref System.Int32 TextDisplayStyles)
```

## Parameters

- `CommandIDCount` (System.Int32): Number of buttons to add
- `CommandIDs` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of command IDs (see Remarks)
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `TextDisplayStyles` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array the text display styles for the buttons as defined in swCommandTabButtonTextDisplay_e

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

True if the buttons are added to the CommandManager tab box, false if not

## Remarks

You can get the CommandID values using ICommandGroup::CommandID or ICommandGroup::ToolbarId after calling ICommandGroup::Activate.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICommandTabBox.AddCommands`
