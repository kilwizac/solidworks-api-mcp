---
type: event
interface: DPartDocEvents_DynamicHighlightNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [parts]
---

# DPartDocEvents_DynamicHighlightNotifyEventHandler

Post-notifies the application when dynamic highlighting of the selected object changes from on to off, and vice versa.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_DynamicHighlightNotifyEventHandler(System.Boolean bHighlightState)
```

## Parameters

- `bHighlightState` (System.Boolean): True if highlighting is on, false if it is off

## Remarks

If developing a C++ application, use swPartDynamicHighlightNotify to register for this notification.

To send this notification, specify -1 for the index for any of the ISelectionMgr methods. See Example.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Example on the help page of DPartDocEvents_DynamicHighlightNotifyEventHandler](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.DPartDocEvents_DynamicHighlightNotifyEventHandler.html)
