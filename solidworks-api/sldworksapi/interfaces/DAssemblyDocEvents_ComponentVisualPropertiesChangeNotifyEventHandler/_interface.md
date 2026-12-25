---
type: event
interface: DAssemblyDocEvents_ComponentVisualPropertiesChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_ComponentVisualPropertiesChangeNotifyEventHandler

Fired when a visual property, such as color, transparency, and so on, of a component is changed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ComponentVisualPropertiesChangeNotifyEventHandler(System.Object Component)
```

## Parameters

- `Component` (System.Object): IComponent2

## Remarks

If developing a C++ application, use swAssemblyComponentVisualPropertiesChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
