---
type: event
interface: DAssemblyDocEvents_FeatureManagerTabActivatedPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, features]
---

# DAssemblyDocEvents_FeatureManagerTabActivatedPreNotifyEventHandler

Fired before the active tab in the Manager Pane changes.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FeatureManagerTabActivatedPreNotifyEventHandler(System.Int32 CommandIndex, System.String CommandTabName)
```

## Parameters

- `CommandIndex` (System.Int32): Index of the active tab in the Manager Pane
- `CommandTabName` (System.String): Name of the active tab in the Manager Pane

## Remarks

If developing a C++ application, use swAssemblyFeatureManagerTabActivatedPreNotify to register for this notification.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0
