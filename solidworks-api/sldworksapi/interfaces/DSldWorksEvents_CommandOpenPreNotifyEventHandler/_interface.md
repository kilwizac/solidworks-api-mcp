---
type: event
interface: DSldWorksEvents_CommandOpenPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [file-io, ui]
---

# DSldWorksEvents_CommandOpenPreNotifyEventHandler

Fired before a command, including a PropertyManager page, executes or opens.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_CommandOpenPreNotifyEventHandler(System.Int32 Command, System.Int32 UserCommand)
```

## Parameters

- `Command` (System.Int32): SOLIDWORKS command ID as defined in swCommands_e
- `UserCommand` (System.Int32): Third-party application's command item's ID (see Remarks)

## Return Value

0 to execute the command or open a PropertyManager page, 1 to not

## Remarks

If developing a C++ application, use swAppCommandOpenPreNotify to register for this notification.

The UserCommand argument is the ID assigned to your application's command item when it was added to a CommandGroup. For example:

```
cmdIndex0 = cmdGroup.AddCommandItem("CreateCube", -1, "Create a cube", "Create cube", 0, "CreateCube", "", 0);

cmdIds[0] = cmdGroup.get_CommandID(cmdIndex0);
```

Selecting the Create cube command in the user interface causes the CommandOpenPreNotify event to fire. The Command parameter is swCommands_e.swCommands_User_Toolbar_Min, and the userCommand parameter is cmdIDs[0].

Call CommandCloseNotify to fire an event when the PropertyManager page is okay'd or canceled.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Fire Events When PropertyManager Page Opened and Canceled (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_VB.htm)
- [Fire Events When PropertyManager Page Opened and Canceled (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_VBNET.htm)
- [Fire Events When PropertyManager Page Opened and Canceled (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_CSharp.htm)
