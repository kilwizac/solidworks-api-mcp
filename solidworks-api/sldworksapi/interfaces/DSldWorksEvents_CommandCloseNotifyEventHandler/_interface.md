---
type: event
interface: DSldWorksEvents_CommandCloseNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# DSldWorksEvents_CommandCloseNotifyEventHandler

Fired when a command, including a PropertyManager page, is okay'd or canceled by a user.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_CommandCloseNotifyEventHandler(System.Int32 Command, System.Int32 reason)
```

## Parameters

- `Command` (System.Int32): Command as defined in swCommands_e
- `reason` (System.Int32):

  Reason as defined by:
  - swCommands_e.swCommands_PmOK or swCommands_e.swCommands_PmCancel (for PropertyManager page closures)

  - swCommands_e.swCommands_Exit_Measure (for Measure dialog closures)

  - swCommands_Comp_Isolate_Exit (for Isolate dialog closures)

## Remarks

If developing a C++ application, use swAppCommandCloseNotify to register for this notification.

You can combine:
- the IAssemblyDoc FeatureEditPreNotify event or the IPartDoc FeatureEditPreNotify event with the ISldWorks CommandCloseNotify event and swCommands_e.swCommands_EditFeature.
- the IAssemblyDoc FeatureSketchEditPreNotify event or the IPartDoc FeatureSketchEditPreNotify event with the ISldWorks CommandCloseNotify event and swCommands_e.swCommands_Sketch.

Call CommandOpenPreNotify to fire an event before a command executes or a PropertyManager page opens.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Fire Events When PropertyManager Page Opened and Canceled (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_VB.htm)
- [Fire Events When PropertyManager Page Opened and Canceled (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_VBNET.htm)
- [Fire Events When PropertyManager Page Opened and Canceled (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_PropertyManager_Page_Opened_and_Canceled_Example_CSharp.htm)
