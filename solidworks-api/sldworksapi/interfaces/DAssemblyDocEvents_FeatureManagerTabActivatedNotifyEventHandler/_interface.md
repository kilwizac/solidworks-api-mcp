---
type: event
interface: DAssemblyDocEvents_FeatureManagerTabActivatedNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, features]
---

# DAssemblyDocEvents_FeatureManagerTabActivatedNotifyEventHandler

Fired when the active tab in the Manager Pane changes.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FeatureManagerTabActivatedNotifyEventHandler(System.Int32 CommandIndex, System.String CommandTabName)
```

## Parameters

- `CommandIndex` (System.Int32): Index of the active tab in the Manager Pane
- `CommandTabName` (System.String): Name of the active tab in the Manager Pane

## Remarks

If developing a C++ application, use swAssemblyFeatureManagerTabActivatedNotify to register for this notification.

## Availability

SOLIDWORKS FCS 2017, Revision Number 25.0

## Examples

- [Change Active Tab in Manager Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_CSharp.htm)
- [Change Active Tab in Manager Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_VBNET.htm)
- [Change Active Tab in Manager Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_VB.htm)
