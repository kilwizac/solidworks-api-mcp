---
type: method
interface: ICommandTabBox
member: GetCommands
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [ui]
---

# ICommandTabBox.GetCommands

Gets the buttons' command IDs, text display styles, and number of commands on the CommandManager tab box.

## Signature

```csharp
System.Int32 GetCommands(out System.Object CommandIDs, out System.Object TextDisplayStyles)
```

## Parameters

- `CommandIDs` (System.Object): Array of command IDs for the buttons
- `TextDisplayStyles` (System.Object): Array of the text display styles for the buttons as defined in swCommandTabButtonTextDisplay_e

## Return Value

Number of buttons on this CommandManager tab box

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Create CommandManager Tab and Tab Boxes (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_CSharp.htm)
- [Create CommandManager Tab and Tab Boxes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_VB.NET.htm)

## See Also

- `ICommandTabBox.IGetCommands`
