---
type: method
interface: ISldWorks
member: RunCommand
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, documents, ui]
---

# ISldWorks.RunCommand

Runs the specified SOLIDWORKS command.

## Signature

```csharp
System.Boolean RunCommand(System.Int32 CommandID, System.String NewTitle)
```

## Parameters

- `CommandID` (System.Int32): SOLIDWORKS command as defined in swCommands_e (see Remarks)
- `NewTitle` (System.String): Your title for the SOLIDWORKS PropertyManager page, if invoked by this command

## Return Value

True if the SOLIDWORKS command ran, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Fire Events When PropertyManager Page Opened and Canceled (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_VB.htm)
- [Record Macros (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Record_Macros_Example_CSharp.htm)
- [Record Macros (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Record_Macros_Example_VBNET.htm)
- [Record Macros (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Record_Macros_Example_VB.htm)

## See Also

- `IModelDocExtension.RunCommand`
- `ISldWorks.IsCommandEnabled`
- `ISldWorks.GetRunningCommandInfo`
- `DSldWorksEvents_CommandCloseNotifyEventHandler`
- `DSldWorksEvents_CommandOpenPreNotifyEventHandler`
- `ISldWorks.RecordLine`
- `ISldWorks.RecordLineCSharp`
- `ISldWorks.RecordLineVBnet`
