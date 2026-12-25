---
type: event
interface: DAssemblyDocEvents_UserSelectionPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies, selections, ui]
---

# DAssemblyDocEvents_UserSelectionPreNotifyEventHandler

Fired when an interactive user moves the cursor over or clicks a model view in an assembly document.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_UserSelectionPreNotifyEventHandler(System.Int32 SelType)
```

## Parameters

- `SelType` (System.Int32): Type of object to be selected as defined by swSelectType_e

## Remarks

Only selections made interactively fire this event; selections made programmatically are ignored by this event.

If developing a C++ application, use swAssemblyUserSelectionPreNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Disable Selection of Faces and Edges Using a Pre-Notify Event (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Selection_of_Faces_and_Edges_Using_a_Pre-Notify_Event_Example_VB.htm)
- [Disable Selection of Faces and Edges Using a Pre-Notify Event (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Selection_of_Faces_and_Edges_Using_a_Pre-Notify_Event_Example_VBNET.htm)
- [Disable Selection of Faces and Edges Using a Pre-Notify Event (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Selection_of_Faces_and_Edges_Using_a_Pre-Notify_Event_Example_CSharp.htm)
- [Get Preselected Object (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Preselected_Object_Example_CSharp.htm)
- [Get Preselected Object (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Preselected_Object_Example_VBNET.htm)
- [Get Preselected Object (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Preselected_Object_Example_VB.htm)
