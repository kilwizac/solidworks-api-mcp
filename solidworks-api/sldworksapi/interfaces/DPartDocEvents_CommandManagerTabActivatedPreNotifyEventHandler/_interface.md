---
type: event
interface: DPartDocEvents_CommandManagerTabActivatedPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [parts, ui]
---

# DPartDocEvents_CommandManagerTabActivatedPreNotifyEventHandler

Pre-notifies you that a SOLIDWORKS CommandManager tab is about to be activated.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_CommandManagerTabActivatedPreNotifyEventHandler(System.Int32 CommandTabIndex, System.String CommandTabName)
```

## Parameters

- `CommandTabIndex` (System.Int32): Index of the tab that is about to be activated
- `CommandTabName` (System.String): Name of the tab

## Remarks

If developing a C++ application, use swPartCommandManagerTabActivatedPreNotify to register for this notification.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
