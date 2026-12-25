---
type: method
interface: IModelDocExtension
member: RunCommand
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, ui]
---

# IModelDocExtension.RunCommand

Runs the specified SOLIDWORKS command.

## Signature

```csharp
System.Boolean RunCommand(System.Int32 CommandID, System.String NewTitle)
```

## Parameters

- `CommandID` (System.Int32): SOLIDWORKS command as defined in swCommands_e
- `NewTitle` (System.String): Your title for the SOLIDWORKS PropertyManager page, if invoked by this command

## Return Value

True if the SOLIDWORKS command ran, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Run SOLIDWORKS Commands (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SOLIDWORKS_Commands_Example_VB.htm)
- [Fire Events When PropertyManager Page Opened and Canceled (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_CSharp.htm)
- [Fire Events When PropertyManager Page Opened and Canceled (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_VBNET.htm)
- [Fire Events When PropertyManager Page Opened and Canceled (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_VB.htm)

## See Also

- `ISldWorks.RunCommand`
- `ISldWorks.IsCommandEnabled`
