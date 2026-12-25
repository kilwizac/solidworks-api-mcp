---
type: event
interface: DModelViewEvents_DisplayModeChangePreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# DModelViewEvents_DisplayModeChangePreNotifyEventHandler

Pre-notifies the user program when a model view display mode is about to be changed.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_DisplayModeChangePreNotifyEventHandler()
```

## Remarks

This event occurs when the display mode is about to be changed using IModelDocExtension::DisplayMode.

If developing a C++ application, use swViewDisplayModeChangePreNotify to register for this notification.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

Contact SOLIDWORKS API Support to obtain Event Monitor for SOLIDWORKS 2012 (VBA).
