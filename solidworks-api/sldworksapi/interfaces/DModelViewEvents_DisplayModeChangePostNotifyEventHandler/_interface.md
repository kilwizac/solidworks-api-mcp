---
type: event
interface: DModelViewEvents_DisplayModeChangePostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# DModelViewEvents_DisplayModeChangePostNotifyEventHandler

Post-notifies the user program when a model view display mode is changed.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_DisplayModeChangePostNotifyEventHandler()
```

## Remarks

This event occurs after the display mode has been changed using IModelDocExtension::DisplayMode.

If developing a C++ application, use swViewDisplayModeChangePostNotify to register for this notification.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

Contact SOLIDWORKS API Support to obtain Event Monitor for SOLIDWORKS 2012 (VBA).
