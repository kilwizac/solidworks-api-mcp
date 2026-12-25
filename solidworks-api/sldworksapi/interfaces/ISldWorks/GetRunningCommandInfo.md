---
type: method
interface: ISldWorks
member: GetRunningCommandInfo
returns: void
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetRunningCommandInfo

Get a command's ID or PropertyManager page's command ID, title, and whether it is active in the user-interface.

## Signature

```csharp
void GetRunningCommandInfo(out System.Int32 CommandID, out System.String PMTitle, out System.Boolean IsUiActive)
```

## Parameters

- `CommandID` (System.Int32): Command's ID or PropertyManager page's command ID as defined in swCommands_e
- `PMTitle` (System.String): Title of PropertyManager page
- `IsUiActive` (System.Boolean): True if command or PropertyManager page is active in the user-interface, false if not

## Remarks

Before using this method, you must add a reference to the SOLIDWORKS commands type library or DLL to access the SOLIDWORKS commands.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Fire Events When PropertyManager Page Opened and Canceled (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_VB.htm)
- [Fire Events When PropertyManager Page Opened and Canceled (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_VBNET.htm)
- [Fire Events When PropertyManager Page Opened and Canceled (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_CSharp.htm)

## See Also

- `ISldWorks.RunCommand`
- `ISldWorks.IsCommandEnabled`
- `DSldWorksEvents_CommandOpenPreNotifyEventHandler`
- `DSldWorksEvents_CommandCloseNotifyEventHandler`
