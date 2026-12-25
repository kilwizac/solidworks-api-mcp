---
type: event
interface: DAssemblyDocEvents_CommandManagerTabActivatedPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [assemblies, ui]
---

# DAssemblyDocEvents_CommandManagerTabActivatedPreNotifyEventHandler

Pre-notifies you that a SOLIDWORKS CommandManager tab is about to be activated.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_CommandManagerTabActivatedPreNotifyEventHandler(System.Int32 CommandTabIndex, System.String CommandTabName)
```

## Parameters

- `CommandTabIndex` (System.Int32): Index of the tab that is about to be activated
- `CommandTabName` (System.String): Name of the tab

## Remarks

If developing a C++ application, use swAssemblyCommandManagerTabActivatedPreNotify to register for this notification.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
