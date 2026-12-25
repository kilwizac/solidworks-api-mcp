---
type: method
interface: ICommandTabBox
member: IGetCommands
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [ui]
---

# ICommandTabBox.IGetCommands

Gets the buttons' Command IDs, text display styles, and number of commands on the CommandManager tab box.

## Signature

```csharp
System.Int32 IGetCommands(out System.Int32 CommandIDs, out System.Int32 TextDisplayStyles)
```

## Parameters

- `CommandIDs` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of command IDs (see Remarks)
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `TextDisplayStyles` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array the text display styles for the buttons as defined in swCommandTabButtonTextDisplay_e

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method

## Return Value

Number of buttons on this CommandManager tab box

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `ICommandTabBox.GetCommands`
