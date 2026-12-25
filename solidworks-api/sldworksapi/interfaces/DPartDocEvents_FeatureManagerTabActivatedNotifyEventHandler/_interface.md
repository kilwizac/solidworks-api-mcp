---
type: event
interface: DPartDocEvents_FeatureManagerTabActivatedNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features, parts]
---

# DPartDocEvents_FeatureManagerTabActivatedNotifyEventHandler

Fired when the active tab changes in the Manager Pane.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FeatureManagerTabActivatedNotifyEventHandler(System.Int32 CommandIndex, System.String CommandTabName)
```

## Parameters

- `CommandIndex` (System.Int32): Index of the active tab in the Manager Pane
- `CommandTabName` (System.String): Index of the active tab in the Manager Pane

## Remarks

If developing a C++ application, use swPartFeatureManagerTabActivatedNotify to register for this notification.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0
