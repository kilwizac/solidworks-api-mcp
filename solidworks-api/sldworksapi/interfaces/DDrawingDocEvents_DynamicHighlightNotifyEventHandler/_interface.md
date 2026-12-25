---
type: event
interface: DDrawingDocEvents_DynamicHighlightNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings]
---

# DDrawingDocEvents_DynamicHighlightNotifyEventHandler

Post-notifies the application when dynamic highlighting of the selected object changes from on to off, and vice versa.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_DynamicHighlightNotifyEventHandler(System.Boolean bHighlightState)
```

## Parameters

- `bHighlightState` (System.Boolean): True if highlighting is on, false if it is off

## Remarks

To send this notification, specify -1 for the index for any of the ISelectionMgr methods. See Example.

If developing a C++ application, use swDrawingDynamicHighlightNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Example on the help page of DDrawingDocEvents_DynamicHighlightNotifyEventHandler](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.DDrawingDocEvents_DynamicHighlightNotifyEventHandler.html)
