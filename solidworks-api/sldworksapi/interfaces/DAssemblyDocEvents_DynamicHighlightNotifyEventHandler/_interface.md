---
type: event
interface: DAssemblyDocEvents_DynamicHighlightNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_DynamicHighlightNotifyEventHandler

Post-notifies the application when dynamic highlighting of the selected object changes from on to off, and vice versa.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_DynamicHighlightNotifyEventHandler(System.Boolean bHighlightState)
```

## Parameters

- `bHighlightState` (System.Boolean): True if highlighting is on, false if it is off

## Remarks

If developing a C++ application, use swAssemblyDynamicHighlightNotify to register for this notification.

To send this notification, specify -1 for the index for any of the ISelectionMgr methods. See Example.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Example on the help page of DAssemblyDocEvents_DynamicHighlightNotifyEventHandler](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.DAssemblyDocEvents_DynamicHighlightNotifyEventHandler.html)
