---
type: event
interface: DAssemblyDocEvents_ComponentDisplayStateChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_ComponentDisplayStateChangeNotifyEventHandler

Fired when the display state, such as shaded, wireframe, and so on, of a component is changed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ComponentDisplayStateChangeNotifyEventHandler(System.Object Component)
```

## Parameters

- `Component` (System.Object): IComponent2

## Remarks

If developing a C++ application, use swAssemblyComponentDisplayStateChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
